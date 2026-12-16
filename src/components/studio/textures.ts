import * as THREE from "three";

export type Draw = (c: CanvasRenderingContext2D, w: number, h: number) => void;

/** Seeded so the room looks identical on every visit. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function canvasTexture(w: number, h: number, draw: Draw) {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  draw(cv.getContext("2d")!, w, h);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

type Ctx = CanvasRenderingContext2D;

/**
 * A skyline as two layers sharing one drawing pass: plain daylight masonry, which
 * the scene tints by the hour, and everything that glows once the sun is down.
 */
function skyline(w: number, h: number, draw: (day: Ctx, night: Ctx) => void) {
  let day!: Ctx;
  const lights = canvasTexture(w, h, (night) => {
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    day = cv.getContext("2d")!;
    draw(day, night);
  });
  const body = new THREE.CanvasTexture(day.canvas);
  body.colorSpace = THREE.SRGBColorSpace;
  body.anisotropy = 8;
  return { body, lights };
}

const MASONRY = "#ffffff";
/** Unlit glass and joints, so a daytime facade is not a blank slab. */
const PANE = "rgba(24,32,58,.3)";

function litWindows(
  day: Ctx,
  c: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  r: () => number,
  density: number,
) {
  for (let yy = y + 6; yy < y + h - 4; yy += 8)
    for (let xx = x + 4; xx < x + w - 4; xx += 7)
      if (r() < density) {
        c.fillStyle =
          r() < 0.8
            ? `rgba(255,206,133,${0.45 + r() * 0.5})`
            : `rgba(168,199,255,${0.4 + r() * 0.4})`;
        c.fillRect(xx, yy, 3, 4);
        day.fillStyle = PANE;
        day.fillRect(xx, yy, 3, 4);
      }
}

/** Distant haze layer: anonymous blocks. */
export const farCity = () => {
  const [w, h] = [4096, 512];
  return skyline(w, h, (day, night) => {
    const r = seeded(21);
    for (let x = 0; x < w; ) {
      const bw = 26 + r() * 54;
      const bh = 70 + r() * 150;
      day.fillStyle = MASONRY;
      day.fillRect(x, h - bh, bw, bh);
      litWindows(day, night, x, h - bh, bw, bh, r, 0.16);
      x += bw + r() * 12;
    }
  });
};

/** Near layer: the Dubai landmarks. */
export const nearCity = () => {
  const [w, h] = [2048, 768];
  return skyline(w, h, (day, night) => {
    const r = seeded(99);

    for (let x = 0; x < w; ) {
      const bw = 44 + r() * 64;
      const bh = 70 + r() * 170;
      day.fillStyle = MASONRY;
      day.fillRect(x, h - bh, bw, bh);
      litWindows(day, night, x, h - bh, bw, bh, r, 0.3);
      x += bw + 4 + r() * 22;
    }

    // Burj Khalifa: stepped tiers narrowing into a spire.
    const bx = 400;
    const tiers: [number, number][] = [
      [92, 150],
      [78, 235],
      [64, 320],
      [50, 400],
      [38, 470],
      [26, 530],
      [15, 585],
      [7, 640],
      [3, 715],
    ];
    tiers.forEach(([tw, th], i) => {
      const off = i % 2 ? 5 : -5;
      day.fillStyle = MASONRY;
      day.fillRect(bx - tw / 2 + off * (i < 7 ? 1 : 0), h - th, tw, th);
    });
    tiers.slice(0, 7).forEach(([tw, th], i) => {
      const off = i % 2 ? 5 : -5;
      const next = tiers[i - 1]?.[1] ?? 0;
      litWindows(day, night, bx - tw / 2 + off, h - th, tw, th - next, r, 0.6);
    });
    night.fillStyle = "#ff6b5e";
    night.beginPath();
    night.arc(bx, h - 716, 4, 0, 7);
    night.fill();

    // Burj Al Arab: the sail.
    const sx = 1010;
    day.fillStyle = MASONRY;
    day.beginPath();
    day.moveTo(sx, h);
    day.lineTo(sx, h - 400);
    day.quadraticCurveTo(sx + 165, h - 270, sx + 150, h);
    day.fill();
    night.strokeStyle = "rgba(255,221,164,.85)";
    day.strokeStyle = PANE;
    for (const c of [day, night]) {
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(sx, h);
      c.lineTo(sx, h - 430);
      c.stroke();
      c.beginPath();
      c.moveTo(sx, h - 400);
      c.quadraticCurveTo(sx + 165, h - 270, sx + 150, h);
      c.stroke();
      c.lineWidth = 2;
    }
    for (let i = 0; i < 15; i++) {
      const y = h - 24 - i * 24;
      const t = (h - y) / 400;
      night.strokeStyle = `rgba(150,190,255,${0.5 - t * 0.25})`;
      for (const c of [day, night]) {
        c.beginPath();
        c.moveTo(sx + 8, y);
        c.lineTo(sx + 8 + 138 * Math.sqrt(Math.max(0, 1 - t)), y);
        c.stroke();
      }
    }

    // Emirates Towers: the slanted pair.
    [
      [1310, 360, 66],
      [1405, 300, 60],
    ].forEach(([x, th, tw]) => {
      day.fillStyle = MASONRY;
      day.beginPath();
      day.moveTo(x, h);
      day.lineTo(x, h - th + 70);
      day.lineTo(x + tw, h - th);
      day.lineTo(x + tw, h);
      day.fill();
      litWindows(day, night, x, h - th + 74, tw, th - 74, r, 0.5);
      night.strokeStyle = "rgba(255,221,164,.8)";
      night.lineWidth = 2;
      night.beginPath();
      night.moveTo(x, h - th + 70);
      night.lineTo(x + tw, h - th);
      night.stroke();
    });

    // Dubai Frame.
    day.strokeStyle = "#ffd9a0";
    night.strokeStyle = "#d9a95b";
    for (const c of [day, night]) {
      c.lineWidth = 15;
      c.strokeRect(1690, h - 285, 150, 300);
    }
  });
};

/** Woven gold motifs in a white lattice over a gold rim, as on his own topi. */
export const topiTexture = () => {
  const t = canvasTexture(2048, 512, (c, w, h) => {
    c.fillStyle = "#f6f1e6";
    c.fillRect(0, 0, w, h);
    const stitch = 8;
    const cols = 32;
    const rows = 9;
    const motif = [2, 4, 5, 5, 4, 5, 5, 4, 2];
    for (let row = 0; row < rows; row++)
      for (let i = 0; i < cols; i++) {
        const x = (i + (row % 2) / 2) * (w / cols);
        const y = 8 + row * 50;
        motif.forEach((n, k) => {
          for (let q = 0; q < n; q++) {
            c.fillStyle = (q + k) % 2 ? "#c98f2c" : "#b87d20";
            c.fillRect(x + (q - n / 2 + (k - 4) * 0.22) * stitch, y + k * 5.4, stitch - 1.2, 4.6);
          }
        });
      }
    c.fillStyle = "rgba(120, 96, 60, 0.10)";
    for (let y = 0; y < h; y += 5.4) c.fillRect(0, y, w, 1.2);
    c.fillStyle = "#c8902f";
    c.fillRect(0, h - 44, w, 44);
    c.fillStyle = "#fbf6ea";
    c.fillRect(0, h - 30, w, 9);
    c.fillStyle = "#1b1510";
    for (let i = 0; i < 64; i++) c.fillRect(i * (w / 64), h - 16, 13, 10);
  });
  t.wrapS = THREE.RepeatWrapping;
  return t;
};

export const floorTexture = () => {
  const t = canvasTexture(1024, 1024, (c, w, h) => {
    const r = seeded(5);
    const rows = 8;
    for (let i = 0; i < rows; i++) {
      const y = (i * h) / rows;
      let x = -r() * 300;
      while (x < w) {
        const len = 330 + r() * 260;
        const l = 15 + r() * 6;
        c.fillStyle = `hsl(26 ${22 + r() * 8}% ${l}%)`;
        c.fillRect(x, y, len, h / rows);
        for (let k = 0; k < 16; k++) {
          c.fillStyle = `rgba(0,0,0,${r() * 0.12})`;
          c.fillRect(x, y + r() * (h / rows), len, 1 + r() * 2);
        }
        c.fillStyle = "rgba(0,0,0,.6)";
        c.fillRect(x + len - 2, y, 2, h / rows);
        x += len;
      }
      c.fillStyle = "rgba(0,0,0,.65)";
      c.fillRect(0, y, w, 2);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

export const glowTexture = () =>
  canvasTexture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.35, "rgba(255,255,255,.32)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
