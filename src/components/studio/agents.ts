import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTexture } from "./textures";

/** Shared with the rest of the scene, so bloom on and off treats them alike. */
type Kit = {
  glowMat: (color: number, k?: number) => THREE.MeshBasicMaterial;
  halo: (size: number, color: number, opacity: number) => THREE.Sprite;
  fontFamily: string;
};

/** One capability display: a glass panel on a lit stand, gliding along the track. */
export type Agent = {
  root: THREE.Group;
  label: THREE.Sprite;
  /** The slow scan across the screen and the panel's float. */
  animate: (t: number) => void;
};

const GOLD = 0xe7bd6f;
const PANEL_W = 0.42;
const PANEL_H = 0.56;
const SCREEN_W = 0.38;
const SCREEN_H = 0.52;
const PANEL_Y = 0.52;
const TEX_W = 380;
const TEX_H = 520;

type Ctx = CanvasRenderingContext2D;

/** Gold line drawings, one per capability, drawn in a 200 x 200 box. */
const GLYPHS: { name: string; draw: (c: Ctx) => void }[] = [
  {
    name: "Generative AI & LLMs",
    draw: (c) => {
      // A reply being written, and the spark that writes it.
      c.beginPath();
      c.roundRect(10, 50, 140, 100, 16);
      c.moveTo(40, 150);
      c.lineTo(30, 178);
      c.lineTo(66, 150);
      [78, 100, 122].forEach((y, i) => {
        c.moveTo(34, y);
        c.lineTo(i === 2 ? 92 : 126, y);
      });
      c.stroke();
      star(c, 168, 44, 26);
      star(c, 186, 96, 12);
    },
  },
  {
    name: "Agentic AI",
    draw: (c) => {
      // One orchestrator handing work to three agents.
      const hub: [number, number] = [100, 100];
      const leaves: [number, number][] = [
        [30, 40],
        [170, 40],
        [100, 182],
      ];
      c.beginPath();
      leaves.forEach(([x, y]) => {
        c.moveTo(...hub);
        c.lineTo(x, y);
      });
      c.stroke();
      node(c, ...hub, 26, true);
      leaves.forEach(([x, y]) => node(c, x, y, 16));
    },
  },
  {
    name: "Workflow automation",
    draw: (c) => {
      // Three steps in order, and the loop that runs them again.
      c.beginPath();
      [16, 80, 144].forEach((x) => c.roundRect(x, 74, 40, 40, 9));
      c.moveTo(56, 94);
      c.lineTo(80, 94);
      c.moveTo(120, 94);
      c.lineTo(144, 94);
      c.moveTo(164, 120);
      c.bezierCurveTo(164, 176, 36, 176, 36, 120);
      c.stroke();
      arrow(c, 36, 120, -Math.PI / 2);
      arrow(c, 144, 94, 0);
      arrow(c, 80, 94, 0);
    },
  },
  {
    name: "AI-native software",
    draw: (c) => {
      // An application window with code inside.
      c.beginPath();
      c.roundRect(8, 26, 184, 148, 14);
      c.moveTo(8, 56);
      c.lineTo(192, 56);
      c.moveTo(76, 88);
      c.lineTo(52, 114);
      c.lineTo(76, 140);
      c.moveTo(124, 88);
      c.lineTo(148, 114);
      c.lineTo(124, 140);
      c.moveTo(110, 84);
      c.lineTo(90, 144);
      c.stroke();
      [26, 40, 54].forEach((x) => node(c, x, 41, 3.5, true));
    },
  },
  {
    name: "Data intelligence",
    draw: (c) => {
      // Bars of evidence and the trend read from them.
      c.beginPath();
      c.moveTo(14, 180);
      c.lineTo(190, 180);
      c.stroke();
      [
        [24, 70],
        [64, 104],
        [104, 88],
        [144, 132],
      ].forEach(([x, h]) => {
        c.beginPath();
        c.roundRect(x, 180 - h, 26, h, 5);
        c.stroke();
      });
      c.beginPath();
      c.moveTo(20, 92);
      c.lineTo(76, 62);
      c.lineTo(116, 74);
      c.lineTo(178, 22);
      c.stroke();
      node(c, 178, 22, 7, true);
    },
  },
  {
    name: "Systems integration",
    draw: (c) => {
      // Separate systems, joined through one connector.
      c.beginPath();
      [
        [10, 20],
        [10, 136],
        [146, 20],
        [146, 136],
      ].forEach(([x, y]) => c.roundRect(x, y, 44, 44, 10));
      [
        [54, 42],
        [54, 158],
        [146, 42],
        [146, 158],
      ].forEach(([x, y]) => {
        c.moveTo(x, y);
        c.lineTo(100, 100);
      });
      c.stroke();
      node(c, 100, 100, 18, true);
    },
  },
];

function star(c: Ctx, x: number, y: number, r: number) {
  c.beginPath();
  c.moveTo(x, y - r);
  c.quadraticCurveTo(x, y, x + r, y);
  c.quadraticCurveTo(x, y, x, y + r);
  c.quadraticCurveTo(x, y, x - r, y);
  c.quadraticCurveTo(x, y, x, y - r);
  c.fill();
}

function node(c: Ctx, x: number, y: number, r: number, filled = false) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = filled ? c.strokeStyle : "#0d0f16";
  c.fill();
  c.stroke();
  c.fillStyle = c.strokeStyle;
}

function arrow(c: Ctx, x: number, y: number, angle: number) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(-12, -8);
  c.lineTo(-12, 8);
  c.closePath();
  c.fill();
  c.restore();
}

/** The screen: dark glass, a register line, the drawing and a quiet grid. */
function screenTexture(
  index: number,
  draw: (c: Ctx) => void,
  fontFamily: string,
) {
  return canvasTexture(TEX_W, TEX_H, (c, w, h) => {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#151821");
    bg.addColorStop(1, "#0b0c12");
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    c.strokeStyle = "rgba(246,242,234,.05)";
    c.lineWidth = 1;
    for (let x = 30; x < w; x += 40) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, h);
      c.stroke();
    }

    c.font = `700 22px ${fontFamily}`;
    c.textBaseline = "middle";
    c.fillStyle = "#e7bd6f";
    c.fillText(String(index + 1).padStart(2, "0"), 30, 44);
    c.fillStyle = "rgba(246,242,234,.6)";
    c.fillText("CAPABILITY", 72, 44);
    c.fillStyle = "rgba(246,242,234,.16)";
    c.fillRect(30, 70, w - 60, 2);

    c.save();
    c.translate((w - 260) / 2, 150);
    c.scale(1.3, 1.3);
    c.strokeStyle = "#e7bd6f";
    c.fillStyle = "#e7bd6f";
    c.lineWidth = 5;
    c.lineCap = "round";
    c.lineJoin = "round";
    draw(c);
    c.restore();

    c.fillStyle = "rgba(231,189,111,.85)";
    c.fillRect(30, h - 44, 56, 3);
  });
}

/** The floating name plate: a dark pill with a gold hairline. */
function nameTag(name: string, fontFamily: string) {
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
    c.lineWidth = 3;
    c.strokeStyle = "rgba(231,189,111,.85)";
    c.stroke();
    c.font = font;
    c.fillStyle = "#f6f2ea";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(name, w / 2, h / 2 + 3);
  });
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  sprite.userData.aspect = w / h;
  return sprite;
}

/** Six capability displays, alike in build, told apart by what their screen shows. */
export function createAgents(kit: Kit): Agent[] {
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x0d0f16,
    roughness: 0.18,
    metalness: 0.55,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  });
  const steel = new THREE.MeshStandardMaterial({
    color: 0x2a2d36,
    roughness: 0.35,
    metalness: 0.85,
  });
  const trim = kit.glowMat(GOLD, 1.2);
  const panelGeo = new RoundedBoxGeometry(PANEL_W, PANEL_H, 0.026, 3, 0.022);
  const screenGeo = new THREE.PlaneGeometry(SCREEN_W, SCREEN_H);
  const baseGeo = new THREE.CylinderGeometry(0.15, 0.17, 0.03, 40);
  const ringGeo = new THREE.TorusGeometry(0.16, 0.004, 6, 48).rotateX(
    Math.PI / 2,
  );
  const stemGeo = new THREE.CylinderGeometry(
    0.009,
    0.009,
    PANEL_Y - PANEL_H / 2,
    12,
  );
  const edgeGeo = new THREE.BoxGeometry(PANEL_W * 0.5, 0.004, 0.004);
  const scanGeo = new THREE.PlaneGeometry(SCREEN_W * 0.92, 0.006);

  return GLYPHS.map(({ name, draw }, index) => {
    const root = new THREE.Group();

    const base = new THREE.Mesh(baseGeo, steel);
    base.position.y = 0.015;
    base.castShadow = base.receiveShadow = true;
    root.add(base);
    const ring = new THREE.Mesh(ringGeo, trim);
    ring.position.y = 0.032;
    root.add(ring);
    const stem = new THREE.Mesh(stemGeo, steel);
    stem.position.y = (PANEL_Y - PANEL_H / 2) / 2 + 0.03;
    root.add(stem);

    const panel = new THREE.Group();
    panel.position.y = PANEL_Y;
    root.add(panel);
    const slab = new THREE.Mesh(panelGeo, glass);
    slab.castShadow = true;
    panel.add(slab);
    const screen = new THREE.Mesh(
      screenGeo,
      new THREE.MeshBasicMaterial({
        map: screenTexture(index, draw, kit.fontFamily),
        toneMapped: false,
      }),
    );
    screen.position.z = 0.0135;
    panel.add(screen);
    const edge = new THREE.Mesh(edgeGeo, trim);
    edge.position.set(0, PANEL_H / 2 + 0.002, 0);
    panel.add(edge);
    const scan = new THREE.Mesh(
      scanGeo,
      new THREE.MeshBasicMaterial({
        color: GOLD,
        transparent: true,
        opacity: 0.35,
        toneMapped: false,
        depthWrite: false,
      }),
    );
    scan.position.z = 0.0145;
    panel.add(scan);

    const aura = kit.halo(0.5, GOLD, 0.1);
    aura.position.y = 0.03;
    root.add(aura);

    const label = nameTag(name, kit.fontFamily);
    label.position.y = 0.96;
    root.add(label);

    // Out of step with each other, so the six never move as one.
    const phase = index * 1.7;
    const animate = (t: number) => {
      const sweep = ((t * 0.16 + index * 0.37) % 1) * 1.2 - 0.1;
      scan.visible = sweep > 0 && sweep < 1;
      scan.position.y = SCREEN_H / 2 - sweep * SCREEN_H;
      panel.position.y = PANEL_Y + Math.sin(t * 1.1 + phase) * 0.008;
    };
    animate(0);

    return { root, label, animate };
  });
}
