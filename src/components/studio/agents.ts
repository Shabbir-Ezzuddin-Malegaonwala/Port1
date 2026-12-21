import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTexture } from "./textures";

/** Shared with the rest of the scene, so bloom on and off treats them alike. */
type Kit = {
  glowMat: (color: number, k?: number) => THREE.MeshBasicMaterial;
  halo: (size: number, color: number, opacity: number) => THREE.Sprite;
  fontFamily: string;
};

type Part = [
  geometry: THREE.BufferGeometry,
  color: number,
  position: [number, number, number],
  rotation?: [number, number, number],
];

export type Agent = {
  root: THREE.Group;
  head: THREE.Group;
  eyes: THREE.Mesh;
  label: THREE.Sprite;
  /** Moves the prop: blinking lights, growing bars. */
  animate?: (t: number) => void;
};

const SHELL = 0xc4beb2;
const DARK = 0x14171f;
const STEEL = 0x8f939f;
const IVORY = 0xe9e3d6;

const rounded = (w: number, h: number, d: number, r: number) => new RoundedBoxGeometry(w, h, d, 2, r);
const cyl = (top: number, bottom: number, h: number, seg = 24, open = false) =>
  new THREE.CylinderGeometry(top, bottom, h, seg, 1, open);

/** Bakes parts into one vertex-coloured geometry, so a whole body is one draw call. */
function bake(parts: Part[]) {
  const color = new THREE.Color();
  const baked = parts.map(([source, hex, [x, y, z], [rx, ry, rz] = [0, 0, 0]]) => {
    // Always a copy: parts such as the visor are baked into several workers.
    const g = source.index ? source.toNonIndexed() : source.clone();
    g.applyMatrix4(
      new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z),
    );
    color.set(hex);
    const count = g.attributes.position.count;
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) color.toArray(colors, i * 3);
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  });
  return mergeGeometries(baked);
}

/** The floating name plate: a dark pill, outlined in the worker's own colour. */
function nameTag(name: string, tone: number, fontFamily: string) {
  const font = `700 46px ${fontFamily}`;
  const measure = document.createElement("canvas").getContext("2d")!;
  measure.font = font;
  const w = Math.ceil(measure.measureText(name).width) + 64;
  const h = 88;
  const map = canvasTexture(w, h, (c) => {
    c.beginPath();
    c.roundRect(3, 3, w - 6, h - 6, (h - 6) / 2);
    c.fillStyle = "rgba(10,11,16,.9)";
    c.fill();
    c.lineWidth = 4;
    c.strokeStyle = `#${tone.toString(16).padStart(6, "0")}`;
    c.stroke();
    c.font = font;
    c.fillStyle = "#f6f2ea";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(name, w / 2, h / 2 + 3);
  });
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, toneMapped: false }));
  sprite.userData.aspect = w / h;
  return sprite;
}

type Spec = {
  name: string;
  tone: number;
  /** Solid head parts, then the ones that glow in the accent colour. */
  head: Part[];
  headGlow: Part[];
  /** Solid prop parts, held in front of the body. */
  prop: Part[];
  propGlow?: Part[];
  extra?: (prop: THREE.Group, kit: Kit, tone: number) => Agent["animate"];
};

const antenna = (x: number, h: number, top = 0.09): Part => [cyl(0.004, 0.004, h, 6), STEEL, [x, top + h / 2, 0]];
const tip = (x: number, y: number, r = 0.014): Part => [new THREE.SphereGeometry(r, 10, 8), 0xffffff, [x, y, 0]];

const specs = (): Spec[] => [
  {
    name: "AI-native software",
    tone: 0x8fc0ff,
    // A wide, flat head, like a display.
    head: [[rounded(0.31, 0.19, 0.17, 0.035), SHELL, [0, 0, 0]], antenna(0, 0.07)],
    headGlow: [tip(0, 0.172)],
    prop: [
      [rounded(0.29, 0.21, 0.018, 0.008), DARK, [0, 0, 0]],
      [new THREE.BoxGeometry(0.27, 0.026, 0.004), 0x3a4152, [0, 0.085, 0.01]],
      [new THREE.BoxGeometry(0.27, 0.152, 0.004), IVORY, [0, -0.011, 0.01]],
      [new THREE.BoxGeometry(0.07, 0.03, 0.004), 0x2b3350, [-0.085, -0.062, 0.013]],
      [new THREE.BoxGeometry(0.11, 0.012, 0.004), 0x555d73, [-0.065, 0.032, 0.013]],
      [new THREE.BoxGeometry(0.08, 0.012, 0.004), 0x9aa0b0, [-0.08, 0.008, 0.013]],
    ],
    propGlow: [
      [new THREE.BoxGeometry(0.1, 0.11, 0.004), 0xffffff, [0.07, -0.011, 0.013]],
      ...[0, 1, 2].map((i): Part => [new THREE.CircleGeometry(0.006, 10), 0xffffff, [-0.12 + i * 0.018, 0.085, 0.0135]]),
    ],
  },
  {
    name: "Systems integration",
    tone: 0x86e3b1,
    // Square and low, with a pair of antennas.
    head: [[rounded(0.25, 0.16, 0.22, 0.02), SHELL, [0, -0.01, 0]], antenna(-0.085, 0.11, 0.07), antenna(0.085, 0.11, 0.07)],
    headGlow: [tip(-0.085, 0.185, 0.011), tip(0.085, 0.185, 0.011)],
    prop: [
      [rounded(0.25, 0.2, 0.15, 0.01), DARK, [0, 0, 0]],
      ...[0, 1, 2].map((i): Part => [new THREE.BoxGeometry(0.225, 0.048, 0.006), 0x2c3140, [0, 0.06 - i * 0.06, 0.077]]),
      ...[0, 1, 2].map((i): Part => [new THREE.BoxGeometry(0.09, 0.008, 0.004), 0x6a7084, [0.05, 0.06 - i * 0.06, 0.081]]),
    ],
    extra: (prop, kit, tone) => {
      const leds = (odd: number) => {
        const parts: Part[] = [];
        for (let i = 0; i < 9; i++)
          if (i % 2 === odd)
            parts.push([new THREE.BoxGeometry(0.014, 0.014, 0.004), 0xffffff, [-0.095 + (i % 3) * 0.024, 0.06 - Math.floor(i / 3) * 0.06, 0.082]]);
        const m = new THREE.Mesh(bake(parts), kit.glowMat(odd ? 0xffcf7d : tone, 1.8));
        prop.add(m);
        return m;
      };
      const [a, b] = [leds(0), leds(1)];
      return (t) => {
        a.visible = t % 0.9 < 0.6;
        b.visible = t % 0.7 > 0.3;
      };
    },
  },
  {
    name: "Generative AI & LLMs",
    tone: 0xffcf7d,
    // A drum of a head, capped like a storage cylinder.
    head: [
      [cyl(0.125, 0.125, 0.18, 32), SHELL, [0, 0, 0]],
      [cyl(0.135, 0.135, 0.022, 32), STEEL, [0, 0.09, 0]],
      [cyl(0.135, 0.135, 0.022, 32), STEEL, [0, -0.085, 0]],
    ],
    headGlow: [[new THREE.TorusGeometry(0.05, 0.007, 8, 28), 0xffffff, [0, 0.106, 0], [Math.PI / 2, 0, 0]]],
    prop: [0, 1, 2].map((i): Part => [cyl(0.105, 0.105, 0.056, 32), i % 2 ? STEEL : IVORY, [0, -0.075 + i * 0.075, 0]]),
    propGlow: [0, 1].map((i): Part => [cyl(0.097, 0.097, 0.02, 32), 0xffffff, [0, -0.0375 + i * 0.075, 0]]),
  },
  {
    name: "Data intelligence",
    tone: 0xc4a2ff,
    // A domed head with a row of rising rods.
    head: [
      [new THREE.SphereGeometry(0.135, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), SHELL, [0, -0.02, 0]],
      [cyl(0.135, 0.12, 0.07, 28), SHELL, [0, -0.055, 0]],
      antenna(-0.04, 0.04),
      antenna(0, 0.07),
      antenna(0.04, 0.1),
    ],
    headGlow: [tip(-0.04, 0.135, 0.011), tip(0, 0.165, 0.011), tip(0.04, 0.195, 0.011)],
    prop: [
      [rounded(0.28, 0.22, 0.018, 0.012), DARK, [0, 0, 0]],
      [new THREE.BoxGeometry(0.23, 0.005, 0.004), STEEL, [0, -0.08, 0.011]],
    ],
    extra: (prop, kit, tone) => {
      const bars = new THREE.InstancedMesh(new THREE.BoxGeometry(0.034, 1, 0.006), kit.glowMat(tone, 1.2), 5);
      bars.frustumCulled = false;
      prop.add(bars);
      const m = new THREE.Matrix4();
      return (t) => {
        for (let i = 0; i < 5; i++) {
          const h = 0.045 + (0.5 + 0.5 * Math.sin(t * 1.6 + i * 1.25)) * 0.09 + i * 0.006;
          bars.setMatrixAt(i, m.makeScale(1, h, 1).setPosition(-0.09 + i * 0.045, -0.076 + h / 2, 0.013));
        }
        bars.instanceMatrix.needsUpdate = true;
      };
    },
  },
  {
    name: "Agentic AI",
    tone: 0xff9d7a,
    // A tall, narrow head under a broadcast ring.
    head: [[new THREE.CapsuleGeometry(0.105, 0.07, 8, 26), SHELL, [0, 0.01, 0]], antenna(0, 0.05, 0.145)],
    headGlow: [
      [new THREE.TorusGeometry(0.036, 0.006, 8, 26), 0xffffff, [0, 0.225, 0]],
      tip(0, 0.225, 0.01),
    ],
    prop: [
      [cyl(0.095, 0.03, 0.17, 28, true), IVORY, [0, 0.02, 0.07], [Math.PI / 2, 0, 0]],
      [cyl(0.08, 0.022, 0.15, 28), 0x8a4a38, [0, 0.02, 0.062], [Math.PI / 2, 0, 0]],
      [cyl(0.034, 0.034, 0.07, 20), STEEL, [0, 0.02, -0.045], [Math.PI / 2, 0, 0]],
      [rounded(0.024, 0.09, 0.03, 0.008), DARK, [0, -0.04, -0.03]],
    ],
    propGlow: [[new THREE.TorusGeometry(0.095, 0.007, 8, 32), 0xffffff, [0, 0.02, 0.156]]],
  },
  {
    name: "Workflow automation",
    tone: 0xfff1d6,
    // A round head wearing headphones.
    head: [
      [new THREE.SphereGeometry(0.13, 28, 20), SHELL, [0, 0, 0]],
      [new THREE.TorusGeometry(0.14, 0.01, 8, 28, Math.PI), DARK, [0, 0.01, 0]],
      [cyl(0.045, 0.045, 0.035, 20), DARK, [-0.14, 0, 0], [0, 0, Math.PI / 2]],
      [cyl(0.045, 0.045, 0.035, 20), DARK, [0.14, 0, 0], [0, 0, Math.PI / 2]],
    ],
    headGlow: [
      [new THREE.TorusGeometry(0.03, 0.005, 8, 22), 0xffffff, [-0.16, 0, 0], [0, Math.PI / 2, 0]],
      [new THREE.TorusGeometry(0.03, 0.005, 8, 22), 0xffffff, [0.16, 0, 0], [0, Math.PI / 2, 0]],
    ],
    prop: [
      [rounded(0.24, 0.16, 0.1, 0.018), DARK, [0, 0, 0]],
      [rounded(0.09, 0.04, 0.07, 0.01), 0x2c3140, [0, 0.092, 0]],
      [new THREE.BoxGeometry(0.242, 0.03, 0.102), 0x6b4a33, [0, -0.03, 0]],
      [cyl(0.062, 0.062, 0.06, 28), STEEL, [0, -0.005, 0.07], [Math.PI / 2, 0, 0]],
      [cyl(0.052, 0.052, 0.05, 28), 0x0b0d14, [0, -0.005, 0.09], [Math.PI / 2, 0, 0]],
      [new THREE.SphereGeometry(0.04, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0x2f4a7a, [0, -0.005, 0.098], [Math.PI / 2, 0, 0]],
    ],
    extra: (prop, kit) => {
      const rec = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), kit.glowMat(0xff3b30, 2));
      rec.position.set(0.09, 0.055, 0.053);
      prop.add(rec);
      return (t) => {
        rec.visible = t % 1.2 < 0.7;
      };
    },
  },
];

const ARM = -1.25;

/** Six specialists, each told apart by colour, silhouette and what they carry. */
export function createAgents(kit: Kit): Agent[] {
  // One material for every solid part of every worker: colour lives in the vertices.
  const solid = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45 });
  const body = bake([
    [new THREE.CapsuleGeometry(0.115, 0.09, 8, 24), SHELL, [0, 0.23, 0]],
    ...[-1, 1].map((s): Part => [new THREE.CapsuleGeometry(0.022, 0.1, 5, 10), SHELL, [s * 0.125, 0.27, 0.075], [ARM, 0, 0]]),
  ]);
  const band = new THREE.TorusGeometry(0.117, 0.006, 6, 32).rotateX(Math.PI / 2);
  const eyeGeo = bake([-1, 1].map((s): Part => [new THREE.CapsuleGeometry(0.011, 0.018, 4, 8), 0xffffff, [s * 0.043, 0, 0]]));
  const visor: Part = [rounded(0.2, 0.115, 0.05, 0.014), 0x0d0f16, [0, 0, 0.1]];

  const shape = (geo: THREE.BufferGeometry, parent: THREE.Object3D, y = 0) => {
    const m = new THREE.Mesh(geo, solid);
    m.castShadow = true;
    m.receiveShadow = true;
    m.position.y = y;
    parent.add(m);
  };

  return specs().map((spec) => {
    const root = new THREE.Group();
    shape(body, root);
    const belt = new THREE.Mesh(band, kit.glowMat(spec.tone, 1.3));
    belt.position.y = 0.2;
    root.add(belt);

    const light = kit.glowMat(spec.tone, 1.9);
    const head = new THREE.Group();
    head.position.y = 0.47;
    root.add(head);
    shape(bake([...spec.head, visor]), head);
    head.add(new THREE.Mesh(bake(spec.headGlow), light));
    const eyes = new THREE.Mesh(eyeGeo, light);
    eyes.position.set(0, 0.004, 0.128);
    head.add(eyes);

    // Turned out towards the visitor, who sees the workers from their side.
    const prop = new THREE.Group();
    prop.position.set(-0.05, 0.28, 0.22);
    prop.rotation.y = -0.5;
    root.add(prop);
    shape(bake(spec.prop), prop);
    if (spec.propGlow) prop.add(new THREE.Mesh(bake(spec.propGlow), kit.glowMat(spec.tone, 1.1)));
    const animate = spec.extra?.(prop, kit, spec.tone);
    animate?.(0);

    const aura = kit.halo(0.55, spec.tone, 0.18);
    aura.position.y = 0.03;
    root.add(aura);

    const label = nameTag(spec.name, spec.tone, kit.fontFamily);
    label.position.y = 0.86;
    root.add(label);

    return { root, head, eyes, label, animate };
  });
}
