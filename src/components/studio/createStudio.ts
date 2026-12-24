import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { createAgents } from "./agents";
import { createCharacter, type Pose } from "./character";
import { LOGOS } from "./logos";
import { SCRIPT_FONT } from "@/lib/scripts";
import { COMPACT_WIDTH } from "./scrollMap";
import {
  H,
  W,
  drawCapability,
  drawCode,
  drawProject,
  setScreenFont,
  type ProjectScreen,
} from "./screens";
import { createSky } from "./sky";
import { assetFile } from "@/lib/assets";
import { canvasTexture, glowTexture, photoTexture } from "./textures";

/** Where the camera rests for each part of the page, in scroll order. */
export const STATIONS = [
  "desk",
  "proof",
  "capabilities",
  "work",
  "experience",
  "education",
  "stack",
  "certifications",
  "languages",
  "contact",
] as const;

export type StudioState = {
  /** Continuous position along STATIONS. */
  station: number;
  capability: number;
  project: number;
};

export type StudioOptions = {
  canvas: HTMLCanvasElement;
  state: StudioState;
  reduced: boolean;
  capabilities: string[];
  projects: ProjectScreen[];
  code: string[];
  /** Framed logos on the education and certification walls. */
  schools: string[];
  certificates: string[];
  /** One letter of each language's script. */
  scripts: string[];
  fontFamily: string;
};

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = THREE.MathUtils.lerp;
const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

const GOLD = 0xe7bd6f;
const WALL_Z = -3;
const SCREEN_X = [7.4, 10.1, 12.8];
const WORK_X = 18.2;
const RACK_X = 24.6;
const EDU_X = 30.6;
const STACK_X = 36.8;
const CERT_X = 43;
const LANG_X = 49.4;
const PLINTH_Z = -1.5;

/** The logo rings round him: two of six, squashed so they clear the wall. */
const ORBIT_SIZE = 6;
const ORBIT_SQUASH = 0.8;
const STACK_CAMERA_Z = 5.1;

const stationIndex = (name: (typeof STATIONS)[number]) => STATIONS.indexOf(name);

export function createStudio(o: StudioOptions) {
  const { canvas, state } = o;
  setScreenFont(o.fontFamily);
  const compact = () => window.innerWidth < COMPACT_WIDTH;
  const light = compact() || (navigator.hardwareConcurrency ?? 8) <= 4;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  /** Too slow for bloom, so these skip it from the first frame. Arc cards cope. */
  const gl = renderer.getContext();
  const gpuInfo = gl.getExtension("WEBGL_debug_renderer_info");
  const gpu = gpuInfo ? String(gl.getParameter(gpuInfo.UNMASKED_RENDERER_WEBGL)) : "";
  const integrated = /Intel|SwiftShader|llvmpipe|Microsoft Basic/i.test(gpu) && !/Arc/i.test(gpu);
  const maxRatio = () => Math.min(window.devicePixelRatio, light ? 1.4 : 1.75);
  renderer.setPixelRatio(maxRatio());
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  // update() asks for a fresh map every third frame instead.
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0b10);
  scene.fog = new THREE.Fog(0x0a0b10, 11, 26);
  let envTarget: THREE.WebGLRenderTarget | null = null;
  /** Also runs after a lost context, which takes the rendered map with it. */
  const buildEnvironment = () => {
    envTarget?.dispose();
    const pmrem = new THREE.PMREMGenerator(renderer);
    envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();
  };
  scene.environmentIntensity = 0.32;

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);

  // ---------------------------------------------------------------- helpers
  const std = (color: number, roughness = 0.7, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, ...extra });
  type Glow = { mat: THREE.MeshBasicMaterial; color: number; k: number };
  const glows: Glow[] = [];
  /** Bloom wants values past white; drawn directly those would clip to a wrong hue. */
  const tintGlow = ({ mat, color, k }: Glow, direct: boolean) =>
    mat.color.set(color).multiplyScalar(direct ? Math.min(k, 1) : k * 1.7);
  const glowMat = (color: number, k = 1) => {
    const mat = new THREE.MeshBasicMaterial({ toneMapped: false });
    const entry = { mat, color, k };
    glows.push(entry);
    tintGlow(entry, light);
    return mat;
  };
  const add = <T extends THREE.Object3D>(obj: T, x = 0, y = 0, z = 0, parent: THREE.Object3D = scene) => {
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  };
  const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, shadow = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = shadow;
    m.receiveShadow = true;
    return m;
  };
  const rbox = (w: number, h: number, d: number, r: number, mat: THREE.Material) =>
    mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat);

  const metal = std(0xb9bcc6, 0.28, { metalness: 0.9 });
  const darkMetal = std(0x23262f, 0.4, { metalness: 0.6 });
  const brass = std(0xd2a659, 0.28, { metalness: 0.9 });
  const glow = glowTexture();
  const halo = (size: number, color: number, opacity: number) => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glow,
        color,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    s.scale.setScalar(size);
    return s;
  };

  /** Light pooled on the wall: a flat plane, so it can never cut through it. */
  const pool = (w: number, h: number, color: number, opacity: number) =>
    new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        map: glow,
        color,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );

  // ---------------------------------------------------------------- room
  const X0 = -9;
  const X1 = 54.5;
  const len = X1 - X0;
  const mid = (X0 + X1) / 2;

  // Photographed materials. Each surface keeps its flat colour until its photo
  // is in; the warm-up below waits for them so they upload before the first draw.
  const view = photoTexture(assetFile("window-dusk"));
  const stone = photoTexture(assetFile("mat-floor-travertine"), true);
  const walnut = photoTexture(assetFile("mat-walnut-desk"));
  const oak = photoTexture(assetFile("mat-fluted-oak-wall"), true);
  const photosReady = Promise.all([view, stone, walnut, oak].map((p) => p.ready));
  const dress = (
    mat: THREE.MeshStandardMaterial,
    photo: ReturnType<typeof photoTexture>,
    tint: number,
    extra: Partial<THREE.MeshStandardMaterial> = {},
  ) =>
    void photo.ready.then((texture) => {
      if (!texture) return;
      Object.assign(mat, { map: texture, ...extra });
      mat.color.set(tint);
      mat.needsUpdate = true;
    });

  stone.texture.repeat.set(len / 3.2, 10 / 3.2);
  const floorMat = std(0x2a211c, 0.75, { metalness: 0.05 });
  dress(floorMat, stone, 0x5c5852, { bumpMap: stone.texture, bumpScale: 0.35 });
  const floor = mesh(new THREE.PlaneGeometry(len, 10), floorMat, false);
  floor.rotation.x = -Math.PI / 2;
  add(floor, mid, 0, 2);

  const wallMat = std(0x1c1e28, 0.92);
  const WIN = { x0: -5.2, x1: 4.6, y0: 0.55, y1: 3.5 };
  const wallPiece = (x0: number, x1: number, y0: number, y1: number) =>
    add(
      mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.16), wallMat, false),
      (x0 + x1) / 2,
      (y0 + y1) / 2,
      WALL_Z - 0.08,
    );
  wallPiece(X0, WIN.x0, 0, 4.6);
  wallPiece(WIN.x1, X1, 0, 4.6);
  wallPiece(WIN.x0, WIN.x1, 0, WIN.y0);
  wallPiece(WIN.x0, WIN.x1, WIN.y1, 4.6);
  const endWall = mesh(new THREE.BoxGeometry(0.16, 4.6, 10), wallMat, false);
  add(endWall, X1, 2.3, 2);
  add(endWall.clone(), X0, 2.3, 2);

  // Timber slats break up the long wall and catch the light.
  const slatZones: [number, number][] = [
    [4.9, 5.9],
    [14.5, 15.9],
    [20.6, 23.2],
    [26.4, 28.2],
    [33.4, 40.2],
    [45.8, 53.9],
  ];
  const slatXs = slatZones.flatMap(([a, b]) =>
    Array.from({ length: Math.round((b - a) / 0.11) }, (_, i) => a + i * 0.11),
  );
  // Each slat face samples one thin strip of the fluted oak, so it reads as grain.
  oak.texture.repeat.set(0.08, 1);
  const slatMat = std(0x5b3d26, 0.65);
  dress(slatMat, oak, 0xb08c70);
  const slats = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.055, 4.2, 0.06),
    slatMat,
    slatXs.length,
  );
  const m4 = new THREE.Matrix4();
  slatXs.forEach((x, i) => slats.setMatrixAt(i, m4.setPosition(x, 2.1, WALL_Z + 0.04)));
  slats.receiveShadow = true;
  scene.add(slats);

  add(mesh(new THREE.BoxGeometry(len, 0.1, 0.05), darkMetal, false), mid, 0.05, WALL_Z + 0.03);
  // Cove light: the warm line that runs the full length of the room.
  add(new THREE.Mesh(new THREE.BoxGeometry(len, 0.025, 0.03), glowMat(0xffc880, 1.5)), mid, 4.02, WALL_Z + 0.1);
  const ceiling = mesh(new THREE.BoxGeometry(len, 0.12, 10), std(0x14151c, 0.95), false);
  add(ceiling, mid, 4.5, 2);

  // ---------------------------------------------------------------- window
  const sky = createSky(view.texture, view.ready);
  scene.add(sky.root);

  const ww = WIN.x1 - WIN.x0;
  const wc = (WIN.x0 + WIN.x1) / 2;
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(ww, WIN.y1 - WIN.y0),
    new THREE.MeshBasicMaterial({
      color: 0x8fa8d8,
      transparent: true,
      opacity: 0.045,
      depthWrite: false,
    }),
  );
  add(glass, wc, (WIN.y0 + WIN.y1) / 2, WALL_Z);
  [WIN.y0, WIN.y1].forEach((y) =>
    add(mesh(new THREE.BoxGeometry(ww + 0.12, 0.07, 0.24), darkMetal), wc, y, WALL_Z + 0.02),
  );
  for (let i = 0; i <= 4; i++)
    add(
      mesh(new THREE.BoxGeometry(0.05, WIN.y1 - WIN.y0, 0.14), darkMetal),
      WIN.x0 + (ww / 4) * i,
      (WIN.y0 + WIN.y1) / 2,
      WALL_Z + 0.02,
    );

  // ---------------------------------------------------------------- lights
  // Colours and strengths of hemi, key and rim follow the hour (see sky.ts).
  const hemi = new THREE.HemisphereLight(0x8fa5d8, 0x2a1c12, 0.6);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffe2ba, 1.65);
  key.castShadow = true;
  key.shadow.mapSize.set(light ? 1024 : 2048, light ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 5, bottom: -3, near: 1, far: 20 });
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 4;
  scene.add(key, key.target);
  const rim = new THREE.PointLight(0x7fa0ff, 8, 11, 1.6);
  const warm = new THREE.PointLight(0xffb765, 5, 9, 1.6);
  const accent = new THREE.PointLight(GOLD, 2.4, 7, 1.6);
  scene.add(rim, warm, accent);

  // ---------------------------------------------------------------- desk
  const desk = new THREE.Group();
  add(desk, 0, 0, -0.55);
  const deskMat = std(0x6b4527, 0.45);
  dress(deskMat, walnut, 0xe6c2a6);
  const top = rbox(2.5, 0.06, 1.05, 0.025, deskMat);
  add(top, 0, 0.77, 0, desk);
  add(rbox(2.5, 0.012, 1.052, 0.005, brass), 0, 0.734, 0, desk);
  [-1, 1].forEach((s) => {
    add(rbox(0.06, 0.73, 0.06, 0.015, darkMetal), s * 1.14, 0.365, 0.44, desk);
    add(rbox(0.06, 0.73, 0.06, 0.015, darkMetal), s * 1.14, 0.365, -0.44, desk);
    add(rbox(0.06, 0.06, 0.9, 0.015, darkMetal), s * 1.14, 0.03, 0, desk);
  });

  const codeCv = document.createElement("canvas");
  codeCv.width = W;
  codeCv.height = H;
  const codeCtx = codeCv.getContext("2d")!;
  const codeTex = new THREE.CanvasTexture(codeCv);
  codeTex.colorSpace = THREE.SRGBColorSpace;
  codeTex.anisotropy = 8;

  // A laptop for him, and a monitor turned so the visitor can read it too.
  const laptop = new THREE.Group();
  add(laptop, 0, 0.8, 0.02, desk);
  const alu = std(0x9a9da8, 0.32, { metalness: 0.85 });
  add(rbox(0.52, 0.018, 0.35, 0.008, alu), 0, 0.009, -0.02, laptop);
  const lid = new THREE.Group();
  add(lid, 0, 0.016, 0.155, laptop);
  lid.rotation.x = 0.42;
  add(rbox(0.52, 0.31, 0.012, 0.006, alu), 0, 0.155, 0, lid);
  const lidGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.49, 0.285), glowMat(0xbfd2ff, 0.5));
  lidGlow.rotation.y = Math.PI;
  add(lidGlow, 0, 0.155, -0.0065, lid);
  const mark = new THREE.Mesh(new THREE.CircleGeometry(0.026, 4), glowMat(GOLD, 1.5));
  add(mark, 0, 0.175, 0.0068, lid);

  const monitor = new THREE.Group();
  add(monitor, -0.82, 0.8, -0.22, desk);
  monitor.rotation.y = 0.5;
  add(mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.014, 32), darkMetal), 0, 0.007, 0, monitor);
  add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.3, 12), darkMetal), 0, 0.15, -0.02, monitor);
  // Sits low on its stand: any higher and it hides more of the Burj Khalifa.
  add(rbox(1.025, 0.6625, 0.03, 0.014, darkMetal), 0, 0.385, 0, monitor);
  add(
    new THREE.Mesh(
      new THREE.PlaneGeometry(0.9875, 0.6172),
      new THREE.MeshBasicMaterial({ map: codeTex, toneMapped: false }),
    ),
    0,
    0.385,
    0.0155,
    monitor,
  );

  const ceramic = std(0xc2bcb0, 0.4);
  const mug = mesh(
    new THREE.LatheGeometry(
      [
        [0, 0],
        [0.038, 0],
        [0.043, 0.02],
        [0.043, 0.1],
        [0.039, 0.1],
        [0.037, 0.02],
        [0, 0.015],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
      28,
    ),
    ceramic,
  );
  add(mug, 0.52, 0.8, 0.2, desk);
  const handle = mesh(new THREE.TorusGeometry(0.026, 0.007, 8, 18), ceramic);
  add(handle, 0.572, 0.85, 0.2, desk);
  const steam = Array.from({ length: 4 }, () => add(halo(0.1, 0xffffff, 0.1), 0.52, 0.95, 0.2, desk));

  const plant = new THREE.Group();
  add(plant, 0.98, 0.8, -0.18, desk);
  const pot = mesh(new THREE.CylinderGeometry(0.085, 0.065, 0.13, 28), ceramic);
  add(pot, 0, 0.065, 0, plant);
  const leaf = std(0x3f7a55, 0.6, { side: THREE.DoubleSide });
  for (let i = 0; i < 16; i++) {
    const l = mesh(new THREE.SphereGeometry(0.055, 10, 8), leaf);
    l.scale.set(0.5, 2.1, 0.13);
    const a = i * 2.4;
    const lean = 0.25 + (i % 4) * 0.2;
    add(l, Math.sin(a) * 0.055 * (1 + lean), 0.22 + (i % 3) * 0.035, Math.cos(a) * 0.055 * (1 + lean), plant);
    l.rotation.set(Math.cos(a) * lean, a, -Math.sin(a) * lean, "YXZ");
  }

  const lamp = new THREE.Group();
  add(lamp, 1.02, 0.8, 0.28, desk);
  add(mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.018, 28), brass), 0, 0.009, 0, lamp);
  const post = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.46, 10), brass);
  add(post, 0.04, 0.23, 0, lamp);
  post.rotation.z = -0.17;
  const armRod = mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.3, 10), brass);
  add(armRod, -0.04, 0.5, 0, lamp);
  armRod.rotation.z = 1.15;
  const shade = mesh(
    new THREE.CylinderGeometry(0.03, 0.085, 0.1, 28, 1, true),
    std(0xc99b4d, 0.35, { metalness: 0.8, side: THREE.DoubleSide }),
  );
  add(shade, -0.18, 0.53, 0, lamp);
  add(new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 12), glowMat(0xffd9a0, 2)), -0.18, 0.49, 0, lamp);
  add(halo(0.7, 0xffc37a, 0.28), -0.18, 0.48, 0, lamp);

  // Chair.
  const chair = new THREE.Group();
  add(chair, 0, 0, -1.28);
  const leather = std(0x4a3324, 0.5);
  add(rbox(0.54, 0.09, 0.5, 0.04, leather), 0, 0.42, 0, chair);
  const back = rbox(0.5, 0.62, 0.08, 0.04, leather);
  add(back, 0, 0.86, -0.27, chair);
  back.rotation.x = -0.1;
  add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.32, 12), metal), 0, 0.22, 0, chair);
  for (let i = 0; i < 5; i++) {
    const leg = rbox(0.3, 0.03, 0.045, 0.012, metal);
    const a = (i / 5) * Math.PI * 2;
    add(leg, Math.cos(a) * 0.14, 0.06, Math.sin(a) * 0.14, chair);
    leg.rotation.y = -a;
  }

  const rug = mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.012, 72), std(0x2a2f48, 1), false);
  rug.scale.z = 0.72;
  add(rug, 0, 0.006, -0.5);
  const rugEdge = mesh(new THREE.TorusGeometry(2.03, 0.012, 6, 90), std(0xb18a48, 0.9), false);
  rugEdge.rotation.x = Math.PI / 2;
  rugEdge.scale.y = 0.72;
  add(rugEdge, 0, 0.014, -0.5);

  // ---------------------------------------------------------------- screens
  type Screen = { ctx: CanvasRenderingContext2D; tex: THREE.CanvasTexture; mat: THREE.MeshBasicMaterial };
  const makeScreen = (x: number, y: number, w: number): Screen => {
    const cv = document.createElement("canvas");
    cv.width = W;
    cv.height = H;
    const ctx = cv.getContext("2d")!;
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    // Re-uploaded while on screen, so skip rebuilding mipmaps every time.
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    const h = (w * H) / W;
    const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
    add(rbox(w + 0.07, h + 0.07, 0.07, 0.025, darkMetal), x, y, WALL_Z + 0.05);
    add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat), x, y, WALL_Z + 0.087);
    add(pool(w * 1.9, h * 2, 0xffc98a, 0.22), x, y, WALL_Z + 0.012);
    return { ctx, tex, mat };
  };
  const capScreens = SCREEN_X.map((x) => makeScreen(x, 1.72, 2.1));
  const workScreen = makeScreen(WORK_X, 1.78, 2.75);

  // Real captures, fetched the first time their project is about to be shown.
  const shots = new Map<string, HTMLImageElement>();
  const shotOf = ({ screenshot }: ProjectScreen) => {
    if (!screenshot) return null;
    let img = shots.get(screenshot);
    if (!img) {
      img = new Image();
      // No loop is running to pick the picture up.
      if (o.reduced) img.onload = () => update(0, true);
      img.src = screenshot;
      shots.set(screenshot, img);
    }
    return img.complete && img.naturalWidth ? img : null;
  };

  const refreshScreens = () => {
    capScreens.forEach((s, i) => {
      drawCapability(s.ctx, 6.5, i, o.capabilities[i] ?? "");
      s.tex.needsUpdate = true;
    });
    drawProject(workScreen.ctx, 6, o.projects[0]);
    workScreen.tex.needsUpdate = true;
  };
  refreshScreens();

  // The outgoing project, frozen, so the next one can push it off the wall.
  const outgoing = document.createElement("canvas");
  outgoing.width = W;
  outgoing.height = H;
  const outgoingCtx = outgoing.getContext("2d")!;

  // ---------------------------------------------------------------- server racks
  const ledMat = new THREE.MeshBasicMaterial({ toneMapped: false });
  const ledCount = 3 * 13 * 7;
  const leds = new THREE.InstancedMesh(new THREE.BoxGeometry(0.022, 0.011, 0.006), ledMat, ledCount);
  const ledColor = new THREE.Color();
  for (let r = 0; r < 3; r++) {
    const x = RACK_X - 0.95 + r * 0.95;
    add(rbox(0.86, 2.3, 0.7, 0.03, std(0x14161e, 0.45, { metalness: 0.5 })), x, 1.16, WALL_Z + 0.5);
    for (let u = 0; u < 13; u++) {
      add(rbox(0.76, 0.135, 0.02, 0.008, std(0x20232e, 0.5, { metalness: 0.5 })), x, 0.2 + u * 0.16, WALL_Z + 0.858);
      for (let k = 0; k < 7; k++)
        leds.setMatrixAt(r * 91 + u * 7 + k, m4.setPosition(x - 0.31 + k * 0.038, 0.2 + u * 0.16, WALL_Z + 0.872));
    }
    add(new THREE.Mesh(new THREE.BoxGeometry(0.012, 2.1, 0.012), glowMat(GOLD, 1.3)), x + 0.4, 1.16, WALL_Z + 0.865);
  }
  scene.add(leds);
  const paintLeds = (t: number) => {
    for (let i = 0; i < ledCount; i++) {
      const on = Math.sin(t * (1.5 + (i % 7)) + i * 1.7) > 0.1;
      ledColor.setHex(i % 11 === 0 ? GOLD : i % 3 ? 0x6fd6a0 : 0x7fb0ff).multiplyScalar(on ? 1.5 : 0.12);
      leds.setColorAt(i, ledColor);
    }
    if (leds.instanceColor) leds.instanceColor.needsUpdate = true;
  };
  paintLeds(0);

  // ---------------------------------------------------------------- tech keycaps
  const capFace = (name: string, hex: string, path: string) =>
    canvasTexture(256, 256, (c, w) => {
      c.fillStyle = "#cfc8bb";
      c.fillRect(0, 0, w, w);
      c.save();
      c.translate(58, 34);
      c.scale(5.8, 5.8);
      c.fillStyle = hex === "000000" ? "#15171f" : `#${hex}`;
      c.fill(new Path2D(path));
      c.restore();
      c.fillStyle = "#2a2d38";
      c.textAlign = "center";
      let size = 30;
      do c.font = `700 ${size--}px ${o.fontFamily}`;
      while (c.measureText(name).width > 210);
      c.fillText(name, 128, 222);
    });
  const capBody = new RoundedBoxGeometry(0.46, 0.46, 0.17, 3, 0.05);
  const capPlane = new THREE.PlaneGeometry(0.38, 0.38);
  const CAP_SIDE = new THREE.Color(0xbdb5a6);
  const caps = LOGOS.slice(0, ORBIT_SIZE * 2).map((l) => {
    const g = new THREE.Group();
    const side = std(0xbdb5a6, 0.5);
    g.add(mesh(capBody, side));
    const face = new THREE.Mesh(
      capPlane,
      new THREE.MeshStandardMaterial({ map: capFace(l.name, l.hex, l.path), roughness: 0.5 }),
    );
    face.position.z = 0.0862;
    g.add(face);
    scene.add(g);
    return { g, side, face };
  });
  const plinth = mesh(new THREE.CylinderGeometry(1.15, 1.2, 0.12, 64), std(0x23262f, 0.4, { metalness: 0.5 }));
  add(plinth, STACK_X, 0.06, PLINTH_Z);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.012, 8, 90), glowMat(GOLD, 1.6));
  ring.rotation.x = Math.PI / 2;
  add(ring, STACK_X, 0.125, PLINTH_Z);

  // ---------------------------------------------------------------- framed logos
  let disposed = false;
  const loader = new THREE.TextureLoader();
  const mountMat = std(0xbfbab0, 0.9);
  /** A lit logo in a brass frame, as large as the mount allows. */
  const frameLogo = (src: string, x: number, y: number, w: number, h: number) => {
    add(rbox(w, h, 0.05, 0.015, brass), x, y, WALL_Z + 0.04);
    add(mesh(new THREE.PlaneGeometry(w - 0.08, h - 0.08), mountMat, false), x, y, WALL_Z + 0.067);
    const pic = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshStandardMaterial({ transparent: true, opacity: 0, color: 0xbfbab0, roughness: 0.9 }),
    );
    add(pic, x, y, WALL_Z + 0.07);
    loader.load(src, (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      const img = tex.image as HTMLImageElement;
      const k = Math.min((w - 0.26) / img.width, (h - 0.3) / img.height);
      pic.scale.set(img.width * k, img.height * k, 1);
      pic.material.map = tex;
      pic.material.opacity = 1;
      pic.material.needsUpdate = true;
      // No loop is running to pick the logo up.
      if (o.reduced) update(0, true);
    });
    const top = y + h / 2;
    add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.09, 14), brass), x, top + 0.34, WALL_Z + 0.22);
    add(pool(w * 1.8, 1.9, 0xffd9a0, 0.3), x, top + 0.12, WALL_Z + 0.012);
  };
  o.schools.slice(0, 2).forEach((src, i) => frameLogo(src, EDU_X + (i ? 0.82 : -0.82), 2.1, 1.54, 1.04));
  o.certificates.slice(0, 3).forEach((src, i) => frameLogo(src, CERT_X + (i - 1) * 1.18, 2, 1.08, 1.08));

  // Graduation cap, on its own plinth under the two university logos.
  const CAP_Z = -2.25;
  add(mesh(new THREE.CylinderGeometry(0.29, 0.33, 0.85, 40), std(0x23262f, 0.4, { metalness: 0.5 })), EDU_X, 0.425, CAP_Z);
  const capRing = new THREE.Mesh(new THREE.TorusGeometry(0.295, 0.008, 8, 60), glowMat(GOLD, 1.5));
  capRing.rotation.x = Math.PI / 2;
  add(capRing, EDU_X, 0.852, CAP_Z);
  const gradCap = new THREE.Group();
  add(gradCap, EDU_X, 0.86, CAP_Z);
  const felt = std(0x1f2c52, 0.85);
  add(mesh(new THREE.CylinderGeometry(0.165, 0.18, 0.13, 32), felt), 0, 0.065, 0, gradCap);
  const board = rbox(0.5, 0.022, 0.5, 0.008, felt);
  board.rotation.y = Math.PI / 4;
  add(board, 0, 0.14, 0, gradCap);
  add(mesh(new THREE.SphereGeometry(0.018, 14, 10), brass), 0, 0.155, 0, gradCap);
  const cord = mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.3, 6), brass);
  cord.rotation.z = Math.PI / 2;
  add(cord, 0.15, 0.156, 0, gradCap);
  add(mesh(new THREE.CylinderGeometry(0.006, 0.02, 0.17, 10), brass), 0.305, 0.075, 0, gradCap);

  // ---------------------------------------------------------------- languages
  const scriptFace = (symbol: string) =>
    canvasTexture(384, 384, (c, w) => {
      c.beginPath();
      c.roundRect(64, 64, w - 128, w - 128, 48);
      c.shadowColor = "rgba(231,189,111,.85)";
      c.shadowBlur = 46;
      c.fillStyle = "#171a24";
      c.fill();
      c.shadowBlur = 0;
      c.lineWidth = 5;
      c.strokeStyle = "#e7bd6f";
      c.stroke();
      c.textAlign = "center";
      c.font = `600 142px ${SCRIPT_FONT}`;
      // Scripts sit differently on the baseline, so centre the ink itself.
      const ink = c.measureText(symbol);
      c.shadowColor = "rgba(243,213,151,.7)";
      c.shadowBlur = 20;
      c.fillStyle = "#f3d597";
      c.fillText(symbol, w / 2, w / 2 + (ink.actualBoundingBoxAscent - ink.actualBoundingBoxDescent) / 2);
    });
  const SCRIPT_POS: [number, number][] = [
    [-1.35, 1.3],
    [-0.92, 2.08],
    [0, 2.5],
    [0.92, 2.08],
    [1.35, 1.3],
  ];
  const scriptBody = new RoundedBoxGeometry(0.52, 0.52, 0.07, 3, 0.03);
  const scriptPlane = new THREE.PlaneGeometry(0.8, 0.8);
  const scripts = o.scripts.slice(0, SCRIPT_POS.length).map((symbol) => {
    const g = new THREE.Group();
    g.add(mesh(scriptBody, darkMetal));
    const face = new THREE.Mesh(
      scriptPlane,
      new THREE.MeshBasicMaterial({
        map: scriptFace(symbol),
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    face.position.z = 0.04;
    g.add(face);
    scene.add(g);
    return { g, face };
  });
  add(pool(6, 4.4, 0xffc98a, 0.2), LANG_X, 1.9, WALL_Z + 0.09);

  // ---------------------------------------------------------------- the line
  // One track of light joins every station; the team walks along it.
  const TRACK_Z = 0.3;
  /** Further back, where the closer wall shots still see an agent head to foot. */
  const AGENT_BACK_Z = -0.85;
  /** Just in front of the desk, where the opening shot sees them whole. */
  const AGENT_DESK_Z = 0.16;
  /** Between the chair and the window, for the closer shots of the desk. */
  const AGENT_WINDOW_Z = -2.6;
  const AGENT_SCALE = 1.05;
  const trackX0 = -3.6;
  const trackX1 = 52;
  add(mesh(new THREE.BoxGeometry(trackX1 - trackX0, 0.012, 0.16), darkMetal, false), (trackX0 + trackX1) / 2, 0.006, TRACK_Z);
  [-0.055, 0.055].forEach((dz) =>
    add(
      new THREE.Mesh(new THREE.BoxGeometry(trackX1 - trackX0, 0.008, 0.012), glowMat(GOLD, 1.25)),
      (trackX0 + trackX1) / 2,
      0.014,
      TRACK_Z + dz,
    ),
  );

  const agents = createAgents({ glowMat, halo, fontFamily: o.fontFamily });
  agents.forEach((a) => scene.add(a.root));
  /** Places on the track. Six capability displays share them, taking turns. */
  const AGENT_SLOTS = 3;

  // Dust in the light.
  const dustN = light ? 160 : 420;
  const dustPos = new Float32Array(dustN * 3);
  for (let i = 0; i < dustN; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 14;
    dustPos[i * 3 + 1] = Math.random() * 4;
    dustPos[i * 3 + 2] = -2.6 + Math.random() * 5;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      map: glow,
      color: 0xffdfae,
      size: 0.028,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  scene.add(dust);

  // ---------------------------------------------------------------- cast
  const him = createCharacter(() => {
    if (o.reduced && !disposed) update(0, true);
  });
  scene.add(him.root);
  const pose: Pose = { sit: 1, type: 1, point: 0, wave: 0, walk: 0, headYaw: 0, headPitch: 0 };
  const place = { x: 0, z: -1.24, yaw: 0 };

  type Mark = { x: number; z: number; yaw: number } & Omit<Pose, "walk">;
  const markFor = (i: number): Mark => {
    const still = { sit: 0, type: 0, point: 0, wave: 0, headYaw: 0, headPitch: 0 };
    switch (STATIONS[i]) {
      case "desk":
        return { ...still, x: 0, z: -1.24, yaw: 0, sit: 1, type: 1 };
      case "proof":
        return { ...still, x: 0, z: -1.24, yaw: 0, sit: 1, type: 1, headYaw: 0.25 };
      case "capabilities":
        return { ...still, x: SCREEN_X[state.capability] + 1.42, z: -2.05, yaw: -0.12, point: 1 };
      case "work":
        return { ...still, x: WORK_X + 1.72, z: -1.95, yaw: -0.25, point: 1 };
      case "experience":
        return { ...still, x: RACK_X + 1.65, z: -1.5, yaw: -0.55, headYaw: -0.3 };
      case "stack":
        return { ...still, x: STACK_X, z: -1.5, yaw: 0.1, headPitch: -0.22 };
      case "education":
        return { ...still, x: EDU_X + (compact() ? 1.5 : 1.85), z: -1.9, yaw: -0.6, headYaw: -0.5 };
      case "certifications":
        return { ...still, x: CERT_X + (compact() ? 1.5 : 1.95), z: -1.9, yaw: -0.75, headYaw: -0.45, headPitch: -0.12 };
      case "languages":
        return { ...still, x: LANG_X, z: -1.5, yaw: 0.08, headPitch: -0.08 };
      default:
        return { ...still, x: 0, z: -1.24, yaw: 0, sit: 1, type: 1, wave: 1, headPitch: -0.1 };
    }
  };

  type View = { p: [number, number, number]; t: [number, number, number] };
  const capBlend = { v: 0 };
  /** Slides a wide-screen shot left, moving its subject clear of the copy column. */
  const nudge = (x: number) => (compact() ? 0 : x);
  const viewFor = (i: number): View => {
    const cx = lerp(SCREEN_X[0], SCREEN_X[2], capBlend.v / 2);
    switch (STATIONS[i]) {
      case "desk":
        return { p: [1.0, 1.75, 3.9], t: [0.02, 1.1, -0.8] };
      case "proof":
        return { p: [-1.9, 1.5, 2.6], t: [-0.1, 1.25, -1.2] };
      case "capabilities":
        return { p: [cx + 0.95, 1.55, 3.35], t: [cx + 0.65, 1.12, -3] };
      case "work":
        return { p: [WORK_X + 1.05 - nudge(0.35), 1.6, 3.9], t: [WORK_X + 0.8 - nudge(0.35), 1.28, -3] };
      case "experience":
        return { p: [RACK_X + 1.3 - nudge(0.45), 1.6, 3.7], t: [RACK_X + 0.6 - nudge(0.45), 1.1, -2.4] };
      case "stack":
        // Phones aim higher: the upper ring has to clear the page header.
        return compact()
          ? { p: [STACK_X + 0.6, 1.95, STACK_CAMERA_Z], t: [STACK_X, 1.65, PLINTH_Z] }
          : { p: [STACK_X + 0.38, 1.75, STACK_CAMERA_Z], t: [STACK_X - 0.22, 1.3, PLINTH_Z] };
      case "education":
        return compact()
          ? { p: [EDU_X + 0.45, 1.75, 4.4], t: [EDU_X + 0.33, 1.5, -3] }
          : { p: [EDU_X + 0.45, 1.65, 4.5], t: [EDU_X + 0.2, 1.28, -3] };
      case "certifications":
        return compact()
          ? { p: [CERT_X + 0.35, 1.75, 4.8], t: [CERT_X + 0.25, 1.5, -3] }
          : { p: [CERT_X + 0.45, 1.65, 4.9], t: [CERT_X + 0.22, 1.28, -3] };
      case "languages":
        return compact()
          ? { p: [LANG_X + 0.3, 1.85, 5], t: [LANG_X, 1.6, -1.5] }
          : { p: [LANG_X + 0.15, 1.7, 4.7], t: [LANG_X - 0.22, 1.35, -1.5] };
      default:
        return { p: [1.1, 1.6, 3.15], t: [0, 1.15, -0.85] };
    }
  };

  // ---------------------------------------------------------------- frame
  let composer: EffectComposer | null = null;
  let bloom: UnrealBloomPass | null = null;
  if (!light && !integrated) {
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 2 });
    composer = new EffectComposer(renderer, target);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.3, 0.5, 1.25);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
  }
  /** For slow GPUs: no bloom, no extra full-screen passes. */
  const renderDirect = () => {
    composer?.dispose();
    bloom?.dispose();
    composer = bloom = null;
    glows.forEach((g) => tintGlow(g, true));
  };
  if (integrated) renderDirect();

  let shift = { x: 0, y: 0 };
  let orbitRadius = 1.45;
  /** Name plate height per metre from the camera, for a constant size on screen. */
  let tagScale = 0;
  const resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    composer?.setPixelRatio(renderer.getPixelRatio());
    composer?.setSize(w, h);
    bloom?.setSize(w / 2, h / 2);
    camera.aspect = w / h;
    // The copy sits on the left on wide screens and below on phones, so the
    // projection is shifted instead of re-aiming every camera.
    shift = compact() ? { x: 0, y: 0.29 } : { x: -0.19, y: 0.01 };
    camera.fov = compact() ? 58 : clamp(36 * (1.6 / camera.aspect), 34, 50);
    camera.setViewOffset(w, h, w * shift.x, h * shift.y, w, h);
    camera.updateProjectionMatrix();
    renderer.shadowMap.needsUpdate = true;

    const tagPixels = compact() ? 24 : 30;
    tagScale = ((tagPixels / h) * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / AGENT_SCALE;

    // Narrow windows tighten the rings, so a tile never reaches the copy column.
    const halfWidth =
      Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect * (STACK_CAMERA_Z - PLINTH_Z);
    orbitRadius = compact() ? Math.min(1.1, halfWidth - 0.27) : Math.min(1.45, halfWidth * 0.53 - 0.27);
  };
  resize();

  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  let s = state.station;
  let time = 0;
  let frame = 0;
  let last = performance.now();
  let raf = 0;
  let shown = state.project;
  let shownAt = 0;
  /** Seconds a project takes to slide across the wall screen. */
  const SLIDE = 0.7;
  /** 1 brings the next project in from the right, -1 an earlier one from the left. */
  let slideFrom = 0;
  const pos = new THREE.Vector3();
  const tgt = new THREE.Vector3();
  const v1 = new THREE.Vector3();

  function update(dt: number, snap: boolean) {
    time += dt;
    frame++;
    const follow = (rate: number) => (snap ? 1 : 1 - Math.exp(-rate * dt));
    s += (state.station - s) * follow(5);
    capBlend.v += (state.capability - capBlend.v) * follow(2.6);

    const a = Math.min(STATIONS.length - 1, Math.floor(s));
    const b = Math.min(STATIONS.length - 1, a + 1);
    const f = smooth(clamp(s - a));
    const va = viewFor(a);
    const vb = viewFor(b);
    pos.fromArray(va.p).lerp(v1.fromArray(vb.p), f);
    tgt.fromArray(va.t).lerp(v1.fromArray(vb.t), f);
    // Dolly out on the way between stations; a long trip pulls back further.
    const trip = Math.abs(vb.p[0] - va.p[0]);
    const arc = Math.sin(f * Math.PI);
    pos.z += arc * Math.min(2.4, trip * 0.18);
    pos.y += arc * Math.min(0.5, trip * 0.04);

    pointer.sx += (pointer.x - pointer.sx) * follow(3);
    pointer.sy += (pointer.y - pointer.sy) * follow(3);
    const zoom = compact() ? 1.12 : 1;
    camera.position.set(
      pos.x + pointer.sx * 0.28,
      pos.y - pointer.sy * 0.14 + Math.sin(time * 0.5) * 0.012,
      tgt.z + (pos.z - tgt.z) * zoom,
    );
    camera.lookAt(tgt);

    // ---- him
    const here = Math.round(clamp(s, 0, STATIONS.length - 1));
    const mark = markFor(here);
    const dx = mark.x - place.x;
    const dist = Math.hypot(dx, mark.z - place.z);
    if (!snap && Math.abs(dx) > 4.2) {
      // Out of shot between stations: pick him up just off-frame and walk him in.
      place.x = mark.x - Math.sign(dx) * (mark.sit ? 0 : 1.6);
      place.z = mark.sit ? mark.z : -1.7;
    }
    const moving = !snap && dist > 0.06 && !mark.sit;
    const step = snap ? dist : Math.min(dist, dt * (mark.sit ? 6 : 1.75));
    if (dist > 0.001) {
      place.x += (dx / dist) * step;
      place.z += ((mark.z - place.z) / dist) * step;
    }
    const yaw = moving && !snap ? Math.sign(dx) * 1.2 : mark.yaw;
    place.yaw += (yaw - place.yaw) * follow(7);
    him.root.position.set(place.x, STATIONS[here] === "stack" ? 0.12 : 0, place.z);
    him.root.rotation.y = place.yaw;

    const k = follow(6);
    pose.walk += ((moving && !snap ? 1 : 0) - pose.walk) * follow(8);
    pose.sit += (mark.sit - pose.sit) * follow(mark.sit ? 9 : 14);
    pose.type += (mark.type - pose.type) * k;
    pose.point += ((moving ? 0 : mark.point) - pose.point) * follow(5);
    pose.wave += (mark.wave - pose.wave) * follow(4);
    pose.headYaw += (mark.headYaw + pointer.sx * 0.35 - pose.headYaw) * k;
    pose.headPitch += (mark.headPitch + pointer.sy * 0.15 - pose.headPitch) * k;
    him.pose(pose, time);

    // ---- lights travel with the shot
    key.position.set(tgt.x + 2.6, 5.4, 4.4);
    key.target.position.set(tgt.x, 0.8, -1.4);
    rim.position.set(tgt.x - 2.4, 2.5, -2.2);
    warm.position.set(tgt.x + 1.8, 2.3, 0.6);
    accent.position.set(place.x - 0.8, 1.7, place.z + 1.4);
    dust.position.x = tgt.x;
    dust.rotation.y = Math.sin(time * 0.05) * 0.08;
    dust.position.y = Math.sin(time * 0.18) * 0.12;

    sky.update(time, camera.position.x, compact());
    sky.applyTo(hemi, key, rim);

    // ---- capability displays glide along the track around whatever is on screen, keeping to the
    // side clear of the copy on wide screens
    const span = compact() ? 7.5 : 5.4;
    const patrolX = tgt.x - (compact() ? span / 2 : 1.0);
    const setBack = compact() ? 0 : smooth(clamp((tgt.x - 3) / 3));
    const frontZ = compact() ? TRACK_Z : lerp(AGENT_DESK_Z, TRACK_Z, setBack);
    // The closer desk shots would crop them at the waist, so there they pass
    // behind it. They shrink away around the switch instead of jumping.
    const behindDesk = !compact() && s > 0.5 && tgt.x < 2;
    const swap = compact() ? 1 : clamp(Math.min(Math.abs(s - 0.5) * 5, Math.abs(tgt.x - 2)));
    camera.getWorldDirection(v1);
    agents.forEach((a) => (a.root.visible = false));
    for (let i = 0; i < AGENT_SLOTS; i++) {
      const raw = time * 0.42 + (i + 0.5) * (span / AGENT_SLOTS);
      const lap = Math.floor(raw / span);
      const u = raw - lap * span;
      // Whoever walks off the end is replaced by the next of the six.
      const { root, label, animate } =
        agents[(lap * AGENT_SLOTS + AGENT_SLOTS - 1 - i) % agents.length];
      const x = clamp(patrolX + u, trackX0 + 0.2, trackX1 - 0.2);
      const edge = Math.min(u, span - u);
      // Agents swing round the front of the plinth and its orbiting tiles.
      const clearOfPlinth = smooth(clamp(Math.abs(x - STACK_X) - 1.5));
      const z = behindDesk ? AGENT_WINDOW_Z : lerp(frontZ, AGENT_BACK_Z, setBack * clearOfPlinth);
      root.visible = true;
      root.position.set(x, 0.02, z);
      root.scale.setScalar(clamp(edge * 2.5) * swap * AGENT_SCALE + 0.0001);
      const depth =
        (x - camera.position.x) * v1.x +
        (label.position.y * AGENT_SCALE - camera.position.y) * v1.y +
        (z - camera.position.z) * v1.z;
      const tag = Math.max(0.1, depth) * tagScale;
      label.scale.set(tag * label.userData.aspect, tag, 1);
      // Screens turn most of the way towards the visitor as they pass.
      root.rotation.y = Math.atan2(camera.position.x - x, camera.position.z - z) * 0.85;
      animate(time);
    }

    // ---- two rings of keycaps circle him in opposite directions, one at his
    // thighs and one above his topi, so no tile ever crosses his face or chest
    const fromStack = Math.abs(s - stationIndex("stack"));
    const showCaps = fromStack < 1.3;
    if (showCaps) {
      // Closed until he has stepped inside the rings.
      const inside = smooth(clamp((1.1 - Math.abs(place.x - STACK_X)) / 0.7));
      const open = smooth(clamp(1.25 - fromStack * 1.3)) * inside;
      const tile = compact() ? 0.8 : 1;
      caps.forEach(({ g, side, face }, i) => {
        const upper = i >= ORBIT_SIZE;
        const a = (upper ? -1 : 1) * time * 0.32 + ((i % ORBIT_SIZE) + (upper ? 0.5 : 0)) * (Math.PI / 3);
        const near = Math.sin(a) * 0.5 + 0.5;
        g.position.set(
          STACK_X + Math.cos(a) * orbitRadius,
          (upper ? (compact() ? 2.25 : 2.45) : 0.8) + Math.sin(time * 0.9 + i) * 0.02,
          PLINTH_Z + Math.sin(a) * orbitRadius * ORBIT_SQUASH,
        );
        g.scale.setScalar(Math.max(0.001, open * tile * lerp(0.8, 1, near)));
        g.lookAt(camera.position);
        const shade = lerp(0.45, 1, near);
        side.color.copy(CAP_SIDE).multiplyScalar(shade);
        face.material.color.setScalar(shade);
      });
    }
    caps.forEach(({ g }) => (g.visible = showCaps));

    // ---- the five scripts hover in an arch round him
    const showScripts = Math.abs(s - stationIndex("languages")) < 1.3;
    scripts.forEach(({ g, face }, i) => {
      g.visible = showScripts;
      if (!showScripts) return;
      const [x, y] = SCRIPT_POS[i];
      const spread = compact() ? 0.85 : 1;
      const lift = compact() ? 0.5 : 1;
      g.position.set(
        LANG_X + x * spread,
        (y > 2.2 ? 2.28 + (y - 2.28) * lift : y) + Math.sin(time * 0.8 + i * 1.3) * 0.03,
        -1.62,
      );
      g.scale.setScalar(compact() ? 0.85 : 1);
      g.rotation.set(0, -x * 0.16 + Math.sin(time * 0.5 + i) * 0.06, 0);
      face.material.color.setScalar(0.92 + Math.sin(time * 1.1 + i * 1.7) * 0.08);
    });
    gradCap.rotation.y = -0.35 + Math.sin(time * 0.4) * 0.3;

    steam.forEach((p, i) => {
      const u = (time * 0.35 + i / 4) % 1;
      p.position.y = 0.91 + u * 0.24;
      p.position.x = 0.52 + Math.sin(time * 1.4 + i) * 0.015;
      p.material.opacity = 0.11 * Math.sin(u * Math.PI);
      p.scale.setScalar(0.06 + u * 0.1);
    });

    // ---- the wall screen: the incoming project slides in as the copy does
    if (Math.abs(s - stationIndex("work")) < 0.9) {
      if (shown !== state.project) {
        slideFrom = snap ? 0 : Math.sign(state.project - shown);
        outgoingCtx.drawImage(workScreen.ctx.canvas, 0, 0);
        shown = state.project;
        shownAt = time;
      }
      const sliding = slideFrom !== 0 && time - shownAt < SLIDE;
      if (sliding || snap || frame % 3 === 0) {
        const { ctx, tex } = workScreen;
        const gone = sliding ? 1 - Math.pow(1 - (time - shownAt) / SLIDE, 3) : 1;
        ctx.save();
        ctx.translate((1 - gone) * W * slideFrom, 0);
        drawProject(ctx, snap ? 6 : time - shownAt, o.projects[shown], shotOf(o.projects[shown]));
        ctx.restore();
        if (sliding) ctx.drawImage(outgoing, -gone * W * slideFrom, 0);
        tex.needsUpdate = true;
      }
    }

    // ---- other screens: only what is in shot is redrawn
    if (frame % 3 === 0 || snap) {
      if (s < 1.6 || s > stationIndex("contact") - 0.5) {
        drawCode(codeCtx, snap ? 6 : time, o.code);
        codeTex.needsUpdate = true;
      }
      if (Math.abs(s - stationIndex("capabilities")) < 0.8) {
        const c = capScreens[state.capability];
        drawCapability(c.ctx, snap ? 6.5 : time, state.capability, o.capabilities[state.capability] ?? "");
        c.tex.needsUpdate = true;
      }
      if (Math.abs(s - stationIndex("experience")) < 0.8) paintLeds(time);
    }
    capScreens.forEach((c, i) => {
      const on = i === state.capability || s < 1.5 ? 1 : 0.34;
      c.mat.color.setScalar(lerp(c.mat.color.r, on, follow(5)));
    });

    // Offset from the screen redraws so the two costs land on different frames.
    if (frame % 3 === 1 || snap) renderer.shadowMap.needsUpdate = true;
    if (composer) composer.render(dt);
    else renderer.render(scene, camera);
  }

  // Slower GPUs trade a little sharpness for a steady frame rate. If a step down
  // buys no speed, the browser is capping frames (battery saver), so undo it.
  // Past SLOW_MS no 30fps cap explains it: the post-processing has to go.
  const SLOW_MS = 40;
  const MIN_RATIO = 0.8;
  let tuning = true;
  let sampled = 0;
  let slow = 0;
  let total = 0;
  let before = 0;
  let previousRatio = renderer.getPixelRatio();
  let windowStation = state.station;
  let deviceRatio = window.devicePixelRatio;
  const setRatio = (ratio: number) => {
    renderer.setPixelRatio(ratio);
    resize();
  };
  const tune = (ms: number) => {
    if (!tuning) return;
    // Mid-journey frames say nothing about how either station performs.
    if (Math.abs(state.station - windowStation) > 0.3) {
      windowStation = state.station;
      sampled = slow = total = 0;
      return;
    }
    sampled++;
    total += ms;
    if (ms > 21) slow++;
    if (sampled < 45) return;

    const average = total / sampled;
    const struggling = slow > 20;
    const stepFailed = before > 0 && average > before * 0.9;
    sampled = slow = total = before = 0;
    windowStation = state.station;

    if (stepFailed) {
      tuning = false;
      if (average > SLOW_MS) renderDirect();
      setRatio(previousRatio);
      return;
    }
    if (!struggling) return;
    const ratio = renderer.getPixelRatio();
    if (ratio <= MIN_RATIO) {
      // A browser zoomed out can start at the floor, where a 30fps cap looks the
      // same as a slow GPU. An earlier step that helped tells them apart.
      if (ratio >= maxRatio() && average <= SLOW_MS) return;
      tuning = false;
      renderDirect();
      return;
    }
    before = average;
    previousRatio = ratio;
    setRatio(Math.max(MIN_RATIO, ratio * 0.86));
  };

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    // The first frame's timestamp can be older than start()'s clock reading.
    const elapsed = Math.max(0, now - last);
    tune(Math.min(elapsed, 250));
    // Every follow() and step in update() stays stable at this cap; a lower one
    // makes the camera trail the scroll on slow devices.
    const dt = Math.min(elapsed / 1000, 0.1);
    last = now;
    update(dt, false);
  };

  /** Set while the opening covers the scene, which then holds its sunset. */
  let asleep = false;
  /** False until the room is compiled: drawing before that freezes the page. */
  let ready = false;
  const start = () => {
    if (raf || o.reduced || asleep || !ready) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const onVisibility = () => (document.hidden ? stop() : start());
  const onResize = () => {
    // Browser zoom or a move to another screen: start again from the new cap.
    if (window.devicePixelRatio !== deviceRatio) {
      deviceRatio = window.devicePixelRatio;
      renderer.setPixelRatio(maxRatio());
      tuning = true;
      sampled = slow = total = before = 0;
    }
    resize();
    if (o.reduced) update(0, true);
  };

  const onContextRestored = () => {
    buildEnvironment();
    update(0, true);
  };

  canvas.addEventListener("webglcontextrestored", onContextRestored);
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  // The first draw used to compile every shader and upload every texture in
  // one go, freezing phones for seconds. One object or texture per task leaves
  // gaps for taps and scrolling while the room gets ready.
  const yieldToPage = () => new Promise((resolve) => setTimeout(resolve, 0));
  void (async () => {
    await yieldToPage();
    if (disposed) return;
    buildEnvironment();
    for (const child of [...scene.children]) {
      await yieldToPage();
      if (disposed) return;
      await renderer.compileAsync(child, camera, scene);
    }
    // Photos arriving late are simply uploaded on the draw that first needs them.
    await Promise.race([photosReady, new Promise((resolve) => setTimeout(resolve, 4000))]);
    if (disposed) return;
    const textures = new Set<THREE.Texture>(view.texture.image ? [view.texture] : []);
    scene.traverse((obj) => {
      const { material } = obj as THREE.Mesh;
      for (const mat of Array.isArray(material) ? material : material ? [material] : [])
        for (const value of Object.values(mat)) if (value instanceof THREE.Texture) textures.add(value);
    });
    for (const texture of textures) {
      await yieldToPage();
      if (disposed) return;
      renderer.initTexture(texture);
    }
    await yieldToPage();
    if (disposed) return;
    ready = true;
    update(0, true);
    start();
  })();

  return {
    /** Reduced motion has no loop: the page asks for a still per section. */
    still: () => update(0, true),
    sleep(value: boolean) {
      if (value === asleep) return;
      asleep = value;
      if (value) stop();
      else if (!document.hidden) start();
    },
    dispose() {
      disposed = true;
      stop();
      shots.forEach((img) => (img.onload = null));
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
      scene.traverse((obj) => {
        const m = obj as THREE.Mesh;
        m.geometry?.dispose();
        if (obj instanceof THREE.InstancedMesh) obj.dispose();
        if (obj instanceof THREE.SkinnedMesh) obj.skeleton.dispose();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        mats.forEach((mat) => {
          (mat as THREE.MeshStandardMaterial).map?.dispose();
          mat.dispose();
        });
      });
      envTarget?.dispose();
      composer?.dispose();
      bloom?.dispose();
      renderer.dispose();
    },
  };
}
