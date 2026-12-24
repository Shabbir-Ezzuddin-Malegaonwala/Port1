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

/**
 * A photograph or material from public/assets. `ready` settles once the image
 * is in (or failed), so the room can upload it before its first draw.
 */
export function photoTexture(url: string, repeat = false) {
  const texture = new THREE.Texture();
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  if (repeat) texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  const ready = new THREE.ImageLoader()
    .loadAsync(url)
    .then((image) => {
      texture.image = image;
      texture.needsUpdate = true;
      return texture;
    })
    .catch(() => null);
  return { texture, ready };
}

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

export const glowTexture = () =>
  canvasTexture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.35, "rgba(255,255,255,.32)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
