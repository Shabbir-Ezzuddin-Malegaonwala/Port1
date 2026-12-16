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

export const skyTexture = () =>
  canvasTexture(2048, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#070b1c");
    g.addColorStop(0.45, "#141c3f");
    g.addColorStop(0.72, "#47365e");
    g.addColorStop(0.9, "#b5694f");
    g.addColorStop(1, "#e6a15c");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    const r = seeded(7);
    for (let i = 0; i < 420; i++) {
      c.fillStyle = `rgba(255,255,255,${r() * 0.7})`;
      c.fillRect(r() * w, r() * h * 0.45, 1, 1.3);
    }
  });

function litWindows(
  c: CanvasRenderingContext2D,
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
      }
}

/** Distant haze layer: anonymous blocks. */
export const farCityTexture = () =>
  canvasTexture(4096, 512, (c, w, h) => {
    const r = seeded(21);
    for (let x = 0; x < w; ) {
      const bw = 26 + r() * 54;
      const bh = 70 + r() * 150;
      c.fillStyle = "#2a2748";
      c.fillRect(x, h - bh, bw, bh);
      litWindows(c, x, h - bh, bw, bh, r, 0.16);
      x += bw + r() * 12;
    }
  });

/** Near layer: the Dubai landmarks, drawn as silhouettes. */
export const nearCityTexture = () =>
  canvasTexture(2048, 768, (c, w, h) => {
    const r = seeded(99);
    const body = "#0d1024";

    for (let x = 0; x < w; ) {
      const bw = 44 + r() * 64;
      const bh = 70 + r() * 170;
      c.fillStyle = body;
      c.fillRect(x, h - bh, bw, bh);
      litWindows(c, x, h - bh, bw, bh, r, 0.3);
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
      c.fillStyle = body;
      c.fillRect(bx - tw / 2 + off * (i < 7 ? 1 : 0), h - th, tw, th);
    });
    tiers.slice(0, 7).forEach(([tw, th], i) => {
      const off = i % 2 ? 5 : -5;
      const next = tiers[i - 1]?.[1] ?? 0;
      litWindows(c, bx - tw / 2 + off, h - th, tw, th - next, r, 0.6);
    });
    c.fillStyle = "#ff6b5e";
    c.beginPath();
    c.arc(bx, h - 716, 4, 0, 7);
    c.fill();

    // Burj Al Arab: the sail.
    const sx = 1010;
    c.fillStyle = body;
    c.beginPath();
    c.moveTo(sx, h);
    c.lineTo(sx, h - 400);
    c.quadraticCurveTo(sx + 165, h - 270, sx + 150, h);
    c.fill();
    c.strokeStyle = "rgba(255,221,164,.85)";
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(sx, h);
    c.lineTo(sx, h - 430);
    c.stroke();
    c.beginPath();
    c.moveTo(sx, h - 400);
    c.quadraticCurveTo(sx + 165, h - 270, sx + 150, h);
    c.stroke();
    for (let i = 0; i < 15; i++) {
      const y = h - 24 - i * 24;
      const t = (h - y) / 400;
      c.strokeStyle = `rgba(150,190,255,${0.5 - t * 0.25})`;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(sx + 8, y);
      c.lineTo(sx + 8 + 138 * Math.sqrt(Math.max(0, 1 - t)), y);
      c.stroke();
    }

    // Emirates Towers: the slanted pair.
    [
      [1310, 360, 66],
      [1405, 300, 60],
    ].forEach(([x, th, tw]) => {
      c.fillStyle = body;
      c.beginPath();
      c.moveTo(x, h);
      c.lineTo(x, h - th + 70);
      c.lineTo(x + tw, h - th);
      c.lineTo(x + tw, h);
      c.fill();
      litWindows(c, x, h - th + 74, tw, th - 74, r, 0.5);
      c.strokeStyle = "rgba(255,221,164,.8)";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x, h - th + 70);
      c.lineTo(x + tw, h - th);
      c.stroke();
    });

    // Dubai Frame.
    c.strokeStyle = "#d9a95b";
    c.lineWidth = 15;
    c.strokeRect(1690, h - 285, 150, 300);
  });

/** The gold-on-ivory topi weave. */
export const topiTexture = () => {
  const t = canvasTexture(1024, 256, (c, w, h) => {
    c.fillStyle = "#f4ecd9";
    c.fillRect(0, 0, w, h);
    for (let row = 0; row < 6; row++)
      for (let i = 0; i < 26; i++) {
        const x = i * (w / 26) + (row % 2 ? w / 52 : 0);
        const y = 22 + row * 34;
        c.save();
        c.translate(x, y);
        c.rotate(0.35);
        c.fillStyle = "#bd8c33";
        c.beginPath();
        c.ellipse(0, 0, 7.5, 13, 0, 0, 7);
        c.fill();
        c.fillStyle = "#f4ecd9";
        c.beginPath();
        c.ellipse(0, 2, 2.8, 5.5, 0, 0, 7);
        c.fill();
        c.restore();
      }
    c.fillStyle = "#c39338";
    c.fillRect(0, h - 26, w, 26);
    c.fillStyle = "#e9c877";
    for (let i = 0; i < 70; i++) {
      c.beginPath();
      c.arc(i * (w / 70) + 6, h - 13, 4.4, 0, 7);
      c.fill();
    }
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
