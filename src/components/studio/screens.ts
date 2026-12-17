/**
 * Everything shown on the wall screens is drawn here, frame by frame, as an
 * illustration of what each product does. All words come from `src/content`.
 */

export type ProjectScreen = {
  slug: string;
  title: string;
  /** Architecture layers from the case study, used as on-screen labels. */
  layers: { label: string; nodes: string[] }[];
  results: { value: string; label: string }[];
  /** Image path. Shown under the title bar in place of the illustration. */
  screenshot?: string;
};

type C = CanvasRenderingContext2D;

export const W = 1024;
export const H = 640;

const GOLD = "#e7bd6f";
const SKY = "#8fb8ff";
const GREEN = "#6fd6a0";
const INK = "#f5f1e8";
const DIM = "#8d909c";
const CARD = "#1a1d26";
const LINE = "#2a2e3a";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (t: number) => 1 - Math.pow(1 - clamp(t), 3);

let family = "sans-serif";
export const setScreenFont = (f: string) => {
  family = f;
};
const font = (size: number, weight = 500) => `${weight} ${size}px ${family}`;

function box(c: C, x: number, y: number, w: number, h: number, r: number, fill: string, stroke?: string) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = fill;
  c.fill();
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = 2;
    c.stroke();
  }
}

function text(c: C, s: string, x: number, y: number, size: number, color = INK, weight = 500, max?: number) {
  c.font = font(size, weight);
  c.fillStyle = color;
  let out = s;
  if (max) while (out.length > 3 && c.measureText(out).width > max) out = out.slice(0, -2).trimEnd() + "…";
  c.fillText(out, x, y);
}

function centered(c: C, s: string, x: number, y: number, size: number, color = INK, weight = 500, max?: number) {
  c.textAlign = "center";
  text(c, s, x, y, size, color, weight, max);
  c.textAlign = "left";
}

function base(c: C, title: string) {
  const g = c.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#12141b");
  g.addColorStop(1, "#0b0c11");
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  ["#e7bd6f", "#5b6070", "#3b3f4c"].forEach((k, i) => {
    c.fillStyle = k;
    c.beginPath();
    c.arc(40 + i * 26, 40, 8, 0, 7);
    c.fill();
  });
  text(c, title, 130, 49, 26, INK, 600);
  c.fillStyle = LINE;
  c.fillRect(0, 78, W, 2);
}

const nodesOf = (p: ProjectScreen) => p.layers.flatMap((l) => l.nodes);

function tick(c: C, x: number, y: number, r: number, color = GREEN) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fill();
  c.strokeStyle = "#0b0c11";
  c.lineWidth = r * 0.28;
  c.beginPath();
  c.moveTo(x - r * 0.42, y + r * 0.02);
  c.lineTo(x - r * 0.1, y + r * 0.35);
  c.lineTo(x + r * 0.45, y - r * 0.32);
  c.stroke();
}

/** FURAT: messages arrive on the left, finished records appear on the right. */
function chat(c: C, t: number, p: ProjectScreen) {
  const [inputs, desk, business] = p.layers;
  const cyc = t % 9;
  inputs.nodes.slice(0, 3).forEach((n, i) => {
    const a = ease((cyc - i * 1.1) * 2);
    if (a <= 0) return;
    c.globalAlpha = a;
    const y = 120 + i * 158 + (1 - a) * 24;
    box(c, 56, y, 360, 132, 26, GOLD);
    if (i === 0) {
      box(c, 76, y + 20, 92, 92, 14, "#fff7e4");
      for (let k = 0; k < 4; k++) box(c, 90, y + 36 + k * 17, k % 2 ? 40 : 62, 7, 3, "#c9a661");
    } else if (i === 1) {
      for (let k = 0; k < 22; k++) {
        const hh = 12 + Math.abs(Math.sin(k * 1.3 + t * 5)) * 50;
        box(c, 80 + k * 14, y + 50 - hh / 2, 7, hh, 3, "#5a421a");
      }
    } else for (let k = 0; k < 2; k++) box(c, 80, y + 28 + k * 24, 250 - k * 80, 11, 5, "#8c6a2c");
    text(c, n, i === 0 ? 190 : 80, i === 0 ? y + 76 : y + 112, 28, "#2b1f08", 700);
    c.globalAlpha = 1;
  });
  desk.nodes.slice(0, 4).forEach((n, i) => {
    const a = ease((cyc - 1.4 - i * 0.9) * 2);
    const y = 120 + i * 122;
    box(c, 480, y, 488, 102, 20, CARD, a > 0.9 ? "#3c5a4c" : LINE);
    text(c, n, 510, y + 46, 27, INK, 600, 360);
    text(c, business.nodes[i] ?? "", 510, y + 78, 21, DIM, 500, 360);
    if (a > 0) tick(c, 926, y + 51, 20 * a);
  });
}

/** Valuation: a street grid of comparables feeding one price. */
function map(c: C, t: number, p: ProjectScreen) {
  c.save();
  c.beginPath();
  c.roundRect(40, 108, 600, 492, 22);
  c.clip();
  c.fillStyle = "#171b26";
  c.fillRect(40, 108, 600, 492);
  c.strokeStyle = "#262c3b";
  for (let i = 0; i < 9; i++) {
    c.lineWidth = i % 3 ? 5 : 13;
    c.beginPath();
    c.moveTo(20, 130 + i * 62);
    c.bezierCurveTo(220, 100 + i * 66, 430, 170 + i * 56, 660, 118 + i * 64);
    c.stroke();
    c.beginPath();
    c.moveTo(60 + i * 76, 100);
    c.lineTo(30 + i * 82, 620);
    c.stroke();
  }
  const cx = 340;
  const cy = 350;
  for (let i = 0; i < 16; i++) {
    const a = i * 2.4;
    const d = 70 + (i % 5) * 44;
    const x = cx + Math.cos(a) * d * 1.15;
    const y = cy + Math.sin(a) * d * 0.85;
    const on = (t * 2.2) % 20 > i;
    if (on) {
      c.strokeStyle = "rgba(231,189,111,.28)";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(cx, cy);
      c.stroke();
    }
    c.fillStyle = on ? SKY : "#46506a";
    c.beginPath();
    c.arc(x, y, 9, 0, 7);
    c.fill();
  }
  const pulse = (t * 0.7) % 1;
  c.strokeStyle = `rgba(231,189,111,${1 - pulse})`;
  c.lineWidth = 4;
  c.beginPath();
  c.arc(cx, cy, 20 + pulse * 70, 0, 7);
  c.stroke();
  c.fillStyle = GOLD;
  c.beginPath();
  c.arc(cx, cy, 20, 0, 7);
  c.fill();
  c.restore();
  stats(c, p, 672, 108, 312);
}

function stats(c: C, p: ProjectScreen, x: number, y: number, w: number) {
  p.results.slice(0, 3).forEach((r, i) => {
    const yy = y + i * 168;
    box(c, x, yy, w, 152, 22, CARD, LINE);
    text(c, r.value, x + 26, yy + 72, 50, GOLD, 700, w - 50);
    const words = r.label.split(" ");
    let line = "";
    let ly = yy + 106;
    c.font = font(21, 500);
    for (const word of words) {
      if (c.measureText(line + word).width > w - 52) {
        text(c, line, x + 26, ly, 21, DIM);
        line = "";
        ly += 26;
      }
      line += word + " ";
    }
    text(c, line, x + 26, ly, 21, DIM);
  });
}

/** Operations: one order card travelling through the workflow columns. */
function board(c: C, t: number, p: ProjectScreen) {
  const cols = p.layers.find((l) => l.nodes.length >= 5)?.nodes ?? nodesOf(p).slice(0, 5);
  const cw = 178;
  cols.slice(0, 5).forEach((n, i) => {
    const x = 40 + i * (cw + 14);
    box(c, x, 108, cw, 492, 20, "#151821", LINE);
    text(c, n, x + 20, 150, 24, INK, 600, cw - 36);
    for (let k = 0; k < 3 - (i % 2); k++) {
      box(c, x + 14, 178 + k * 112, cw - 28, 96, 14, CARD);
      box(c, x + 30, 200 + k * 112, 88, 10, 5, "#3a4050");
      box(c, x + 30, 224 + k * 112, 56, 10, 5, "#2d3240");
    }
  });
  const step = (t * 0.55) % 5;
  const i = Math.floor(step);
  const f = ease(clamp((step - i - 0.55) / 0.45));
  const x = 40 + (Math.min(4, i + f) % 5) * (cw + 14);
  c.save();
  c.translate(x + cw / 2, 466 - Math.sin(f * Math.PI) * 34);
  c.rotate(Math.sin(f * Math.PI) * 0.07);
  box(c, -cw / 2 + 8, -50, cw - 16, 100, 16, GOLD);
  box(c, -cw / 2 + 28, -24, 92, 12, 6, "#7c5c21");
  box(c, -cw / 2 + 28, 4, 60, 12, 6, "#a27b34");
  tick(c, cw / 2 - 36, 20, 15, "#3d2c0c");
  c.restore();
}

/** Streaming: four streams merge into one line. */
function streams(c: C, t: number, p: ProjectScreen) {
  const cols = [SKY, "#c4a2ff", GREEN, "#ff9d7a"];
  for (let i = 0; i < 4; i++) {
    const y0 = 170 + i * 110;
    box(c, 40, y0 - 34, 112, 68, 18, CARD, LINE);
    c.fillStyle = cols[i];
    c.beginPath();
    c.arc(96, y0, 13 + Math.sin(t * 4 + i) * 3, 0, 7);
    c.fill();
    c.strokeStyle = cols[i];
    c.lineWidth = 4;
    c.beginPath();
    for (let x = 0; x <= 350; x += 5) {
      const k = x / 350;
      const y = y0 + (335 - y0) * (k * k * (3 - 2 * k)) + Math.sin(x * 0.06 - t * 6 + i) * 13 * (1 - k);
      if (x) c.lineTo(160 + x, y);
      else c.moveTo(160, y);
    }
    c.stroke();
  }
  box(c, 510, 268, 210, 134, 30, GOLD);
  const layer = p.layers[1];
  centered(c, layer.label, 615, 345, 30, "#2b1f08", 700, 190);
  c.strokeStyle = GOLD;
  c.lineWidth = 9;
  c.beginPath();
  c.moveTo(720, 335);
  c.lineTo(984, 335);
  c.stroke();
  for (let i = 0; i < 5; i++) {
    const x = 724 + ((t * 170 + i * 54) % 260);
    c.fillStyle = "#fff5dd";
    c.beginPath();
    c.arc(x, 335, 8, 0, 7);
    c.fill();
  }
  centered(c, p.layers[2].nodes[0], 850, 292, 25, INK, 600, 250);
  centered(c, p.layers[2].nodes[1], 850, 394, 25, DIM, 500, 250);
}

/** Cost: the bill falling. */
function cost(c: C, t: number, p: ProjectScreen) {
  const r = p.results[0];
  text(c, r.value, 54, 208, 108, GOLD, 700);
  text(c, r.label, 60, 254, 28, DIM);
  const n = 18;
  const grow = ease((t % 8) / 2.4);
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1);
    const v = (1 - 0.67 * (1 / (1 + Math.exp(-(k - 0.45) * 13)))) * (0.93 + 0.07 * Math.sin(i * 2.1));
    const hh = 300 * v * clamp(grow * n - i);
    box(c, 54 + i * 51, 596 - hh, 35, hh, 9, k < 0.45 ? "#4a5066" : GOLD);
  }
}

/** Workflow builder: a sentence becomes a graph. */
export function workflow(c: C, t: number, labels: string[]) {
  const pos: [number, number][] = [
    [150, 345],
    [400, 215],
    [400, 475],
    [660, 215],
    [660, 475],
    [890, 345],
  ];
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 4],
    [3, 5],
    [4, 5],
  ];
  const cyc = (t % 10) / 1.1;
  edges.forEach(([a, b], i) => {
    const k = ease(cyc - b + 0.8);
    if (k <= 0) return;
    const [x1, y1] = pos[a];
    const [x2, y2] = pos[b];
    const mx = (x1 + x2) / 2;
    c.strokeStyle = "#4c5268";
    c.lineWidth = 4;
    c.setLineDash([600 * k, 2000]);
    c.beginPath();
    c.moveTo(x1, y1);
    c.bezierCurveTo(mx, y1, mx, y2, x2, y2);
    c.stroke();
    c.setLineDash([]);
    if (k >= 1) {
      const q = (t * 0.6 + i * 0.17) % 1;
      const u = 1 - q;
      const x = u * u * u * x1 + 3 * u * u * q * mx + 3 * u * q * q * mx + q * q * q * x2;
      const y = u * u * u * y1 + 3 * u * u * q * y1 + 3 * u * q * q * y2 + q * q * q * y2;
      c.fillStyle = GOLD;
      c.beginPath();
      c.arc(x, y, 8, 0, 7);
      c.fill();
    }
  });
  const tint = [GOLD, SKY, "#c4a2ff", SKY, "#c4a2ff", GREEN];
  pos.forEach(([x, y], i) => {
    const k = ease(cyc - i + 0.6);
    if (k <= 0) return;
    c.save();
    c.translate(x, y);
    c.scale(k, k);
    box(c, -108, -46, 216, 92, 22, "#1e222d", tint[i]);
    box(c, -90, -20, 40, 40, 12, tint[i]);
    const label = labels[i];
    if (label) text(c, label, -38, 9, 22, INK, 600, 136);
    else {
      box(c, -36, -16, 118 - (i % 3) * 16, 12, 6, "#6a7288");
      box(c, -36, 6, 76, 10, 5, "#3d4354");
    }
    c.restore();
  });
}

/** NexaDesk: tickets sort themselves by priority. */
function tickets(c: C, t: number, p: ProjectScreen) {
  const triage = p.layers[1].nodes;
  const tones = ["#ff8a72", GOLD, SKY, GREEN];
  const order = Math.floor(t / 3) % 2 ? [2, 0, 3, 1] : [0, 1, 2, 3];
  const prev = Math.floor(t / 3) % 2 ? [0, 1, 2, 3] : [2, 0, 3, 1];
  const k = ease(((t % 3) / 3) * 2.6);
  for (let i = 0; i < 4; i++) {
    const row = prev.indexOf(i) + (order.indexOf(i) - prev.indexOf(i)) * k;
    const y = 108 + row * 125;
    box(c, 40, y, 560, 108, 20, CARD, LINE);
    box(c, 40, y + 18, 9, 72, 4, tones[i]);
    c.fillStyle = "#394054";
    c.beginPath();
    c.arc(100, y + 54, 25, 0, 7);
    c.fill();
    box(c, 146, y + 33, 250 - i * 24, 13, 6, "#5b6379");
    box(c, 146, y + 61, 180 + i * 18, 11, 5, "#363c4c");
    box(c, 470, y + 35, 106, 38, 19, tones[i]);
    centered(c, triage[i % triage.length], 523, y + 61, 20, "#14110a", 700, 92);
  }
  box(c, 630, 108, 354, 483, 22, CARD, LINE);
  text(c, p.layers[2].nodes[0], 658, 156, 24, GOLD, 600, 300);
  for (let i = 0; i < 9; i++) {
    const full = 290 - ((i * 67) % 120);
    box(c, 658, 190 + i * 40, Math.max(0.1, full * clamp((t % 3) * 5 - i * 0.9)), 13, 6, "#555d73");
  }
}

/** StockPilot: shelves drain, then a reorder fills them. */
function stock(c: C, t: number, p: ProjectScreen) {
  const signals = p.layers[0].nodes;
  const actions = p.layers[1].nodes;
  for (let i = 0; i < 6; i++) {
    const x = 40 + (i % 3) * 206;
    const y = 108 + Math.floor(i / 3) * 250;
    const ph = (t * 0.16 + i * 0.19) % 1;
    const lvl = ph < 0.8 ? 1 - ph : ease((ph - 0.8) / 0.2) * 0.8 + 0.2;
    const low = lvl < 0.36;
    box(c, x, y, 190, 232, 20, CARD, low ? "#8c4c3f" : LINE);
    for (let k = 0; k < 9; k++) {
      const on = k < Math.round(lvl * 9);
      box(c, x + 22 + (k % 3) * 50, y + 146 - Math.floor(k / 3) * 46, 43, 39, 7, on ? (low ? "#e07f69" : "#b98e49") : "#222631");
    }
    if (i < 3) text(c, signals[i] ?? "", x + 22, y + 214, 20, DIM, 500, 150);
  }
  actions.slice(0, 3).forEach((a, i) => {
    const y = 108 + i * 166;
    box(c, 666, y, 318, 150, 22, i === Math.floor(t / 1.6) % 3 ? "#2c2618" : CARD, i === Math.floor(t / 1.6) % 3 ? GOLD : LINE);
    tick(c, 706, y + 46, 16, GOLD);
    let size = 21;
    c.font = font(size, 600);
    while (size > 12 && c.measureText(a).width > 270) c.font = font(--size, 600);
    text(c, a, 692, y + 112, size, INK, 600, 270);
  });
}

const VIEWS: Record<string, (c: C, t: number, p: ProjectScreen) => void> = {
  furat: chat,
  "jordan-valuation-engine": map,
  "dubai-operations-platform": board,
  "sse-event-centralisation": streams,
  "llm-cost-optimisation": cost,
  "workflow-builder-assistant": (c, t, p) => workflow(c, t, p.layers.map((l) => l.label)),
  nexadesk: tickets,
  stockpilot: stock,
};

/** The area under the title bar drawn by base(). */
const BAR = 80;

/** Cover fit, anchored to the top: that is where a product shows its header. */
function screenshot(c: C, img: HTMLImageElement) {
  const h = H - BAR;
  const k = Math.max(W / img.naturalWidth, h / img.naturalHeight);
  const sw = W / k;
  c.drawImage(img, (img.naturalWidth - sw) / 2, 0, sw, h / k, 0, BAR, W, h);
}

export function drawProject(c: C, t: number, p: ProjectScreen, img?: HTMLImageElement | null) {
  base(c, p.title);
  if (img) return screenshot(c, img);
  (VIEWS[p.slug] ?? ((cc, _t, pp) => stats(cc, pp, 356, 108, 312)))(c, t, p);
}

/** The three capability screens: automation graph, product UI, dashboard. */
export function drawCapability(c: C, t: number, index: number, title: string) {
  base(c, title);
  if (index === 0) return workflow(c, t, ["", "", "", "", "", ""]);
  if (index === 1) {
    box(c, 40, 108, 190, 492, 20, CARD, LINE);
    for (let i = 0; i < 6; i++) box(c, 62, 140 + i * 62, 146, 40, 12, i === Math.floor(t / 1.4) % 6 ? GOLD : "#262b38");
    box(c, 254, 108, 730, 238, 22, "#2a2418");
    const g = c.createLinearGradient(254, 108, 984, 346);
    g.addColorStop(0, "#e7bd6f");
    g.addColorStop(1, "#7d5aa8");
    box(c, 254, 108, 730, 238, 22, "#000");
    c.fillStyle = g;
    c.fill();
    box(c, 294, 160, 330, 30, 12, "rgba(255,255,255,.92)");
    box(c, 294, 208, 230, 18, 8, "rgba(255,255,255,.55)");
    box(c, 294, 258, 150, 50, 25, "#14110a");
    for (let i = 0; i < 3; i++) {
      const y = 370 + Math.sin(t * 1.5 + i) * 6;
      box(c, 254 + i * 248, y, 234, 222, 20, CARD, LINE);
      box(c, 276 + i * 248, y + 22, 190, 100, 14, [SKY, GREEN, "#c4a2ff"][i]);
      box(c, 276 + i * 248, y + 144, 150, 13, 6, "#5b6379");
      box(c, 276 + i * 248, y + 172, 100, 11, 5, "#363c4c");
    }
    return;
  }
  box(c, 40, 108, 600, 300, 22, CARD, LINE);
  c.strokeStyle = GOLD;
  c.lineWidth = 6;
  c.beginPath();
  for (let x = 0; x <= 540; x += 6) {
    const y = 330 - x * 0.28 - Math.sin(x * 0.022 + t * 1.2) * 34 - Math.sin(x * 0.05 + t) * 12;
    if (x) c.lineTo(70 + x, y);
    else c.moveTo(70, y);
  }
  c.stroke();
  c.lineTo(610, 384);
  c.lineTo(70, 384);
  c.fillStyle = "rgba(231,189,111,.14)";
  c.fill();
  box(c, 664, 108, 320, 300, 22, CARD, LINE);
  let a = -Math.PI / 2 + t * 0.2;
  ([
    [0.46, GOLD],
    [0.3, SKY],
    [0.24, GREEN],
  ] as [number, string][]).forEach(([v, col]) => {
    c.strokeStyle = col;
    c.lineWidth = 40;
    c.beginPath();
    c.arc(824, 258, 88, a, a + v * Math.PI * 2 - 0.07);
    c.stroke();
    a += v * Math.PI * 2;
  });
  box(c, 40, 430, 944, 170, 22, CARD, LINE);
  for (let i = 0; i < 26; i++) {
    const hh = 30 + Math.abs(Math.sin(i * 0.7 + t * 0.9)) * 96;
    box(c, 70 + i * 34.5, 580 - hh, 22, hh, 6, i % 5 ? "#4a5370" : GOLD);
  }
}

/** Characters a second, then how long the finished screen holds before it restarts. */
const CODE_SPEED = 48;
const CODE_HOLD = 6.5;

/** The desk monitor, set large enough to read from the hero camera. Built only from profile facts. */
export function drawCode(c: C, t: number, lines: string[]) {
  base(c, "");
  const shown = lines.slice(0, 6);
  const total = shown.join("").length;
  let left = Math.floor((t % (total / CODE_SPEED + CODE_HOLD)) * CODE_SPEED);
  shown.forEach((l, i) => {
    const y = 152 + i * 88;
    text(c, String(i + 1), 40, y, 34, "#6a7084", 600);
    const s = l.slice(0, Math.max(0, left));
    const last = i === shown.length - 1;
    // The caret follows the typing, then waits at the end of the last line.
    const caret = left > 0 && (left < l.length || last);
    left -= l.length;
    text(c, s, 96, y, 60, i === 0 ? GOLD : i % 2 ? INK : SKY, 700, W - 150);
    if (caret && t % 1 < 0.6) box(c, 108 + c.measureText(s).width, y - 47, 22, 56, 3, GOLD);
  });
}
