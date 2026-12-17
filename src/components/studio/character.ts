import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { topiTexture } from "./textures";

export type Pose = {
  /** 0 standing, 1 seated. */
  sit: number;
  /** Typing at the desk. */
  type: number;
  /** Arm raised towards the screen on his right. */
  point: number;
  wave: number;
  /** Walk cycle strength. */
  walk: number;
  headYaw: number;
  headPitch: number;
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// ------------------------------------------------------------- measurements
// Everything below is in pixels of his reference pictures, so the shapes and
// the two textures cut from those pictures line up.

/** Head and beard every 3px from 40 down: front, back and widest depth, half width, nose. */
const HEAD: [number, number, number, number, number][] = [
  [55.9, -55.4, 0, 50.8, 0],
  [57.6, -56.3, 0, 52.2, 0],
  [59.8, -57.4, 0, 54.2, 0],
  [62.2, -58.6, 0, 56.3, 0],
  [64.6, -59.8, 0, 58.4, 0],
  [67, -61, 0, 60.5, 0],
  [69.3, -62.1, 0, 62.4, 0],
  [71.3, -62.9, 0, 63.9, 0],
  [73, -63.4, 0, 64.9, 0],
  [74.5, -63.7, 0, 65.7, 0],
  [76, -64, 0, 66.5, 0],
  [77.5, -64.3, 0, 67.2, 0],
  [79, -64.6, 0, 68, 0],
  [80.5, -64.9, 0, 68.7, 0],
  [82, -65.2, 0, 69.4, 0],
  [83.6, -65.5, 0, 69.8, 0],
  [85.3, -65.8, 0, 70, 0],
  [86.9, -66.1, 0, 70, 0],
  [88.6, -66.4, 0, 70, 0],
  [90.3, -66.7, 0, 70, 0],
  [91.9, -67, 0, 70, 0],
  [93.3, -67.3, 0, 70, 0],
  [94.6, -67.6, 0, 70, 0],
  [95.8, -67.9, 0, 70, 0],
  [97.1, -68.2, 0, 70, 0],
  [98.1, -68.5, 0, 70, 0],
  [99, -68.8, 0, 70, 0],
  [99.7, -69.1, 0, 70, 0],
  [100.5, -69.4, 0, 70, 0],
  [101.2, -69.7, 0, 70, 0],
  [101.6, -69.9, 0, 70, 0],
  [101.5, -70, 0, 70, 0],
  [101.1, -70, 0, 70, 0],
  [100.7, -70, 0, 70, 0],
  [100.3, -70, 0, 70, 0],
  [100, -70, 0, 70, 1.1],
  [99.8, -70, 0, 70, 2.2],
  [99.6, -70, 0, 70.1, 3.6],
  [99.4, -69.8, 0, 70.2, 5.4],
  [99.2, -69.3, 0, 70.4, 7.2],
  [99.2, -68.6, 0, 70.5, 9],
  [99.4, -67.9, 0, 70.7, 10.8],
  [99.8, -67, 0, 70.8, 12.5],
  [100.2, -66.2, 0, 71.1, 14.1],
  [100.6, -65.1, 0, 71.5, 15.7],
  [101.1, -64, 0, 72, 17.3],
  [101.6, -62.8, 0, 72.6, 18.9],
  [102.2, -61.6, 0, 73.2, 19.5],
  [102.8, -60.3, 0, 73.8, 18],
  [103.4, -59, 0, 74.4, 10.2],
  [104.1, -57.7, 0, 75, 3.8],
  [104.9, -56.3, 0, 75.6, 0],
  [105.8, -54.9, 0.1, 76.2, 0],
  [106.5, -53.5, 0.9, 76.8, 0],
  [106.9, -52.2, 2.8, 77.4, 0],
  [107, -51, 5.7, 78, 0],
  [107, -49.8, 9, 78.6, 0],
  [107, -48.5, 12.4, 79.2, 0],
  [107.2, -46.7, 15.8, 79.7, 0],
  [107.5, -43.9, 19.1, 80, 0],
  [108, -40.4, 22.5, 80.2, 0],
  [108.8, -36.4, 25.9, 80.4, 0],
  [109.9, -32, 29.2, 80.5, 0],
  [111.3, -26.6, 32.6, 80.7, 0],
  [113, -19.9, 36, 80.8, 0],
  [114.7, -12.6, 39.3, 80.8, 0],
  [116.2, -5.7, 42.5, 80.5, 0],
  [117.3, -0.2, 45.3, 80.1, 0],
  [118.2, 3.8, 47.6, 79.6, 0],
  [119, 7, 49.7, 79.2, 0],
  [119.8, 10, 51.7, 78.7, 0],
  [120.7, 13, 53.7, 78.2, 0],
  [121.7, 16, 55.7, 77.4, 0],
  [122.6, 18.9, 57.7, 76.4, 0],
  [123.5, 21.8, 59.7, 75.2, 0],
  [124.3, 24.6, 61.7, 74, 0],
  [124.8, 27.4, 63.7, 72.6, 0],
  [125.3, 30.1, 65.7, 70.9, 0],
  [125.4, 32.9, 67.7, 68.7, 0],
  [124.9, 35.6, 69.7, 66.4, 0],
  [123.9, 38.4, 71.6, 64, 0],
  [122.6, 41.2, 73.3, 61.3, 0],
  [120.9, 44.2, 74.3, 58.1, 0],
  [118.4, 47.3, 74.5, 54.3, 0],
  [115.1, 50.5, 74.3, 50, 0],
  [110.6, 53.9, 74, 44.7, 0],
  [104.4, 57.7, 73.8, 37.8, 0],
  [96.4, 62, 73.5, 29.3, 0],
  [88.8, 65.6, 73.3, 21.6, 0],
];
const HEAD_TOP = 40;
const HEAD_STEP = 3;
/** The neck joint the head turns on: row, and depth behind the table's origin. */
const NECK = { row: 225, depth: -15 };
const HEAD_SCALE = 0.00165;
/** Palm height over the keyboard, and how far in front of his seat it is. */
const KEYS = { y: 0.848, z: 0.545 };

/** Blazer: row, half width, front, back. */
const TORSO = [
  [244, 46, 40, -58],
  [262, 60, 50, -72],
  [285, 98, 60, -88],
  [302, 132, 69, -97],
  [322, 158, 77, -106],
  [345, 170, 86, -113],
  [371, 170, 97, -117],
  [407, 160, 110, -115],
  [443, 150, 118, -108],
  [491, 143, 127, -95],
  [539, 139, 130, -87],
  [587, 141, 130, -85],
  [634, 152, 130, -92],
  [683, 159, 130, -101],
  [730, 167, 126, -106],
  [778, 173, 121, -107],
  [796, 173, 119, -106],
];
const TORSO_HIP = 745;
const TORSO_RISE = 0.00117;
const BODY_SCALE = 0.00128;
const torsoY = (row: number) =>
  row > TORSO_HIP ? (TORSO_HIP - row) * 0.0018 : (TORSO_HIP - row) * TORSO_RISE;

/** The suit texture is the front picture beside the back one, rows 230 to 1350. */
const SUIT = {
  width: 2172,
  back: 1086,
  top: 230,
  height: 1120,
  front0: 526,
  back0: 540,
};

type Ring = {
  y: number;
  width: number;
  front: number;
  back: number;
  /** Where this ring sits in the two pictures: centre column, half width, row. */
  photo: { front: number; back: number; half: number; row: number };
  /** Share of the lower bone, for rings round an elbow or knee. */
  bend?: number;
};

const ROUND = 2 / 2.3;
const squash = (v: number) => Math.sign(v) * Math.abs(v) ** ROUND;

/** Reads a table at a fractional row. */
const sample = (table: readonly (readonly number[])[], at: number) => {
  const i = THREE.MathUtils.clamp(Math.floor(at), 0, table.length - 2);
  const f = THREE.MathUtils.clamp(at - i, 0, 1);
  return table[i].map((v, k) => mix(v, table[i + 1][k], f));
};

/** Point on the head in table pixels; `a` is 0 at the nose and ±π at the back. */
const headPoint = (row: number, a: number): [x: number, depth: number] => {
  const [front, back, mid, width, nose] = sample(
    HEAD,
    (row - HEAD_TOP) / HEAD_STEP,
  );
  const s = Math.sin(a);
  const c = Math.cos(a);
  const x = width * squash(s);
  let z = mid + (c > 0 ? front - mid : mid - back) * squash(c);
  if (c > 0)
    z +=
      nose *
      Math.exp(
        -((x / (6 + 6 * THREE.MathUtils.clamp((row - 150) / 35, 0, 1))) ** 2),
      );
  return [x, z];
};

/**
 * A neater beard than the pictures show: rows below the mouth are drawn closer
 * together, and the sides and front are brought in. 1 is as pictured.
 */
const BEARD = { from: 216, length: 0.52, width: 0.88, depth: 0.84 };
const trim = (
  row: number,
  x: number,
  z: number,
): [x: number, row: number, depth: number] => {
  const sides = THREE.MathUtils.smoothstep(row, 178, 232);
  const front = THREE.MathUtils.smoothstep(row, 212, 262);
  return [
    x * mix(1, BEARD.width, sides),
    row > BEARD.from ? mix(BEARD.from, row, BEARD.length) : row,
    z > 0 ? z * mix(1, BEARD.depth, front) : z,
  ];
};

/** How far the ear stands off the head at this point, in pixels. */
const ear = (row: number, depth: number) => {
  const r = Math.hypot((depth + 13) / 17, (row - 171) / 30);
  return r < 1
    ? (1 - r ** 6) * (7 + THREE.MathUtils.clamp(-depth - 2, 0, 22) * 0.45)
    : 0;
};

/** Lofts rings into a closed tube textured from the front and back pictures. */
const suitGeometry = (rings: Ring[], sides = 20) => {
  const pos: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  const skinIndex: number[] = [];
  const skinWeight: number[] = [];
  for (const face of [1, -1]) {
    const base = pos.length / 3;
    for (const r of rings)
      for (let i = 0; i <= sides; i++) {
        const a = (i / sides - 0.5) * Math.PI;
        const x = squash(Math.sin(a));
        pos.push(
          x * r.width,
          r.y,
          squash(Math.cos(a)) * (face > 0 ? r.front : r.back),
        );
        const column =
          face > 0
            ? r.photo.front + x * r.photo.half
            : SUIT.back + r.photo.back - x * r.photo.half;
        uv.push(
          column / SUIT.width,
          1 - (r.photo.row - SUIT.top) / SUIT.height,
        );
        skinIndex.push(0, 1, 0, 0);
        skinWeight.push(1 - (r.bend ?? 0), r.bend ?? 0, 0, 0);
      }
    for (let j = 0; j < rings.length - 1; j++)
      for (let i = 0; i < sides; i++) {
        const p = base + j * (sides + 1) + i;
        const q = p + sides + 1;
        if (face > 0) index.push(p, q, p + 1, p + 1, q, q + 1);
        else index.push(p, p + 1, q, p + 1, q + 1, q);
      }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(skinIndex, 4));
  g.setAttribute("skinWeight", new THREE.Float32BufferAttribute(skinWeight, 4));
  g.setIndex(index);
  g.computeVertexNormals();
  // The front and back halves meet at the sides: share their normals there.
  const n = g.attributes.normal;
  const half = rings.length * (sides + 1);
  const v = new THREE.Vector3();
  for (let j = 0; j < rings.length; j++)
    for (const i of [0, sides]) {
      const p = j * (sides + 1) + i;
      v.set(
        n.getX(p) + n.getX(p + half),
        n.getY(p) + n.getY(p + half),
        n.getZ(p) + n.getZ(p + half),
      ).normalize();
      n.setXYZ(p, v.x, v.y, v.z);
      n.setXYZ(p + half, v.x, v.y, v.z);
    }
  return g;
};

const headGeometry = () => {
  const rows = 110;
  const cols = 144;
  const last = HEAD_TOP + (HEAD.length - 1) * HEAD_STEP;
  const g = new THREE.PlaneGeometry(1, 1, cols, rows);
  const p = g.attributes.position;
  for (let j = 0; j <= rows; j++) {
    const row = mix(HEAD_TOP, last, j / rows);
    for (let i = 0; i <= cols; i++) {
      const a = (i / cols - 0.5) * 2 * Math.PI;
      const [px, pz] = headPoint(row, a);
      const [x, shown, z] = trim(row, px, pz);
      // Keep the crown of the head well inside the topi.
      const under = THREE.MathUtils.clamp((117 - z * 0.523 - row) / 60, 0, 1);
      const fit = 1 - 0.2 * under;
      const top = Math.max(shown, 72 - z * 0.523);
      const off = Math.abs(Math.sin(a)) > 0.5 ? Math.sign(x) * ear(row, z) : 0;
      p.setXYZ(
        j * (cols + 1) + i,
        (x * fit + off) * HEAD_SCALE,
        (NECK.row - top) * HEAD_SCALE,
        (z * fit - NECK.depth) * HEAD_SCALE,
      );
    }
  }
  g.computeVertexNormals();
  // Close the shading seam at the back of the head.
  const n = g.attributes.normal;
  for (let j = 0; j <= rows; j++) {
    const a = j * (cols + 1);
    n.setXYZ(a, 0, n.getY(a), -1);
    n.setXYZ(a + cols, 0, n.getY(a), -1);
  }
  return g;
};

/**
 * Shabbir, modelled from his own reference pictures: gold and white topi, full
 * beard, aviators, navy suit. Origin is the floor between his feet, facing +z.
 * `onLoad` runs as each texture arrives, for scenes that only draw on demand.
 */
export function createCharacter(onLoad?: () => void) {
  const root = new THREE.Group();
  const std = (
    color: number,
    roughness = 0.7,
    extra: THREE.MeshStandardMaterialParameters = {},
  ) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });

  const picture = (src: string) => {
    const t = new THREE.TextureLoader().load(src, onLoad);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  const suit = std(0xffffff, 0.82, {
    map: picture("/studio/avatar-suit.webp"),
  });
  const face = std(0xffffff, 0.68, {
    map: picture("/studio/avatar-head.webp"),
  });
  const skin = std(0xc98d6b, 0.6);
  const beard = std(0x15110f, 0.85);
  const shirt = std(0x9cc2ef, 0.75);
  const leather = std(0x4a2415, 0.32);
  const sole = std(0x1c110c, 0.7);
  const gold = std(0xd9ad62, 0.25, { metalness: 0.9 });
  const lens = new THREE.MeshPhysicalMaterial({
    color: 0x24130a,
    roughness: 0.08,
    metalness: 0.2,
    clearcoat: 1,
    side: THREE.DoubleSide,
  });

  const mesh = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    parent: THREE.Object3D,
  ) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  /** A sleeve or trouser leg that bends smoothly between two joints. */
  const limb = (
    rings: Ring[],
    parent: THREE.Object3D,
    upper: THREE.Bone,
    lower: THREE.Bone,
    at: THREE.Vector3,
  ) => {
    const g = suitGeometry(rings);
    g.translate(at.x, at.y, at.z);
    const m = new THREE.SkinnedMesh(g, suit);
    m.castShadow = true;
    m.receiveShadow = true;
    m.frustumCulled = false;
    parent.add(m);
    root.updateMatrixWorld(true);
    m.bind(new THREE.Skeleton([upper, lower]));
  };

  const hips = new THREE.Group();
  root.add(hips);
  const torso = new THREE.Group();
  hips.add(torso);
  const torsoRings = Array.from({ length: 49 }, (_, i): Ring => {
    const [row, half, front, back] = sample(
      TORSO,
      (i / 48) * (TORSO.length - 1),
    );
    return {
      y: torsoY(row),
      width: half * BODY_SCALE,
      front: front * BODY_SCALE,
      back: back * BODY_SCALE,
      photo: { front: SUIT.front0, back: SUIT.back0, half: half * 0.96, row },
    };
  });
  mesh(suitGeometry(torsoRings, 28), suit, torso);

  const neck = mesh(
    new THREE.CylinderGeometry(0.062, 0.068, 0.14, 28),
    skin,
    torso,
  );
  neck.position.set(0, 0.6, -0.022);
  const collar = mesh(
    new THREE.CylinderGeometry(0.069, 0.082, 0.05, 32, 1, true),
    shirt,
    torso,
  );
  shirt.side = THREE.DoubleSide;
  collar.position.set(0, 0.592, -0.018);
  collar.rotation.x = 0.2;

  // Head: one sculpted surface wearing his face, then real glasses, beard and topi.
  const head = new THREE.Group();
  head.position.set(0, (TORSO_HIP - NECK.row) * TORSO_RISE, -0.026);
  torso.add(head);
  mesh(headGeometry(), face, head);
  const features = new THREE.Group();
  features.scale.setScalar(HEAD_SCALE);
  features.position.set(0, NECK.row * HEAD_SCALE, -NECK.depth * HEAD_SCALE);
  head.add(features);
  /** Places something by picture row and depth. */
  const put = (o: THREE.Object3D, x: number, row: number, depth: number) =>
    o.position.set(x, -row, depth);

  // Loose hairs, so the beard's edge is soft instead of cut out.
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const HAIRS = 1200;
  const hairs = new THREE.InstancedMesh(
    new THREE.ConeGeometry(0.75, 1, 4, 1, true),
    beard,
    HAIRS,
  );
  const dummy = new THREE.Object3D();
  const up = new THREE.Vector3(0, 1, 0);
  const out = new THREE.Vector3();
  for (let i = 0; i < HAIRS;) {
    const row = mix(196, 303, Math.sqrt(random()));
    const a = (random() * 2 - 1) * 2.5;
    const [x, z] = headPoint(row, a);
    const cheek =
      row < 243 && (Math.abs(x) < 52 || z < mix(24, 2, (row - 196) / 47));
    if (cheek || (row < 285 && Math.abs(a) > 2.1)) continue;
    const [tx, shown, tz] = trim(row, x, z);
    const [, , mid] = sample(HEAD, (row - HEAD_TOP) / HEAD_STEP);
    out.set(x, 0, z - mid).normalize();
    out.y = -0.35 - random() * 0.9 - (row > 285 ? 0.9 : 0);
    out.x += (random() - 0.5) * 1.1;
    out.z += (random() - 0.5) * 1.1;
    out.normalize();
    const length = 4 + random() * 5;
    dummy.position.set(tx, -shown, tz).addScaledVector(out, length * 0.28);
    dummy.quaternion.setFromUnitVectors(up, out);
    dummy.scale.set(1, length, 1);
    dummy.updateMatrix();
    hairs.setMatrixAt(i++, dummy.matrix);
  }
  features.add(hairs);

  // Aviators.
  [-1, 1].forEach((s) => {
    const shape = new THREE.Shape();
    shape.moveTo(-26, 12);
    shape.bezierCurveTo(-18, 25, 18, 25, 26, 14);
    shape.bezierCurveTo(30, 2, 18, -22, 0, -22);
    shape.bezierCurveTo(-18, -22, -31, -4, -26, 12);
    const g = new THREE.Group();
    put(g, s * 31.5, 155, 106);
    g.rotation.set(0.06, s * 0.3, 0);
    g.scale.x = -s;
    features.add(g);
    mesh(new THREE.ShapeGeometry(shape, 18), lens, g).castShadow = false;
    const pts = shape
      .getPoints(12)
      .map((p) => new THREE.Vector3(p.x, p.y, 0.4));
    pts.pop();
    mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(pts, true),
        64,
        1.15,
        6,
        true,
      ),
      gold,
      g,
    );
    const arm = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 57, -146, 98),
      new THREE.Vector3(s * 68, -143, 80),
      new THREE.Vector3(s * 75, -142, 30),
      new THREE.Vector3(s * 75, -143, -8),
    ]);
    mesh(new THREE.TubeGeometry(arm, 20, 1.2, 6), gold, features);
  });
  [
    [137, 11],
    [147, 7],
  ].forEach(([row, x], i) => {
    const bar = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-x, -row - 2, 113),
      new THREE.Vector3(0, -row + (i ? 2 : 0), 116),
      new THREE.Vector3(x, -row - 2, 113),
    ]);
    mesh(new THREE.TubeGeometry(bar, 12, 1, 6), gold, features);
  });

  // Topi: one lathe, oval like the head and tipped back.
  const topiShape = [
    [1, 0],
    [1.005, 14],
    [1, 34],
    [0.97, 54],
    [0.92, 66],
    [0.8, 73],
    [0.5, 77],
    [0, 78],
  ];
  const topi = mesh(
    new THREE.LatheGeometry(
      new THREE.SplineCurve(
        topiShape.map(([x, y]) => new THREE.Vector2(x, y)),
      ).getPoints(36),
      72,
    ),
    std(0xffffff, 0.9, { map: topiTexture(), side: THREE.DoubleSide }),
    features,
  );
  topi.scale.set(78, 1, 88);
  put(topi, 0, 117, 5);
  topi.rotation.x = -0.48;

  // Arms. Columns follow each sleeve down the pictures.
  const SLEEVE = [
    [0.044, 0.01, 346, 0],
    [0.037, 0.032, 348, 0],
    [0.014, 0.054, 352, 0],
    [-0.035, 0.065, 378, 0],
    [-0.12, 0.063, 440, 0],
    [-0.2, 0.059, 500, 0.02],
    [-0.235, 0.057, 527, 0.2],
    [-0.27, 0.056, 553, 0.5],
    [-0.305, 0.055, 575, 0.8],
    [-0.34, 0.053, 595, 0.98],
    [-0.42, 0.048, 630, 1],
    [-0.485, 0.045, 652, 1],
  ];
  const sleeveColumns = (s: number) =>
    s > 0
      ? [
          [684, 370],
          [744, 290],
          [841, 145],
        ]
      : [
          [370, 708],
          [312, 788],
          [212, 938],
        ];
  const makeArm = (s: number) => {
    const shoulder = new THREE.Bone();
    shoulder.position.set(s * 0.203, 0.452, -0.012);
    torso.add(shoulder);
    const elbow = new THREE.Bone();
    elbow.position.y = -0.27;
    shoulder.add(elbow);
    limb(
      SLEEVE.map(([y, r, row, bend]) => {
        const [front, back] = sample(
          sleeveColumns(s),
          row < 510 ? (row - 345) / 165 : 1 + (row - 510) / 196,
        );
        return {
          y,
          width: r,
          front: r * 1.06,
          back: -r * 1.06,
          bend,
          photo: { front, back, row, half: r * 560 },
        };
      }),
      torso,
      shoulder,
      elbow,
      shoulder.position,
    );
    const cuff = mesh(
      new THREE.CylinderGeometry(0.041, 0.04, 0.04, 28),
      shirt,
      elbow,
    );
    cuff.position.y = -0.222;
    const hand = new THREE.Group();
    hand.position.y = -0.282;
    elbow.add(hand);
    mesh(
      new THREE.CylinderGeometry(0.027, 0.026, 0.06, 18),
      skin,
      hand,
    ).position.y = 0.036;
    const palm = mesh(new THREE.SphereGeometry(0.044, 24, 18), skin, hand);
    palm.scale.set(0.95, 1.15, 0.5);
    // Each finger hangs from its own knuckle so it can curl towards the palm (-z).
    const fingers = Array.from({ length: 4 }, (_, i) => {
      const knuckle = new THREE.Group();
      knuckle.position.set(
        (i - 1.5) * 0.0195,
        -0.036 + Math.abs(i - 1.5) * 0.006,
        0,
      );
      hand.add(knuckle);
      mesh(
        new THREE.CapsuleGeometry(0.0098, 0.042, 6, 12),
        skin,
        knuckle,
      ).position.y = -0.026;
      return knuckle;
    });
    const thumb = mesh(
      new THREE.CapsuleGeometry(0.0115, 0.034, 6, 12),
      skin,
      hand,
    );
    thumb.position.set(-s * 0.043, -0.01, 0.008);
    thumb.rotation.z = -s * 0.6;
    // The index finger is the one beside the thumb.
    const index = s > 0 ? fingers[0] : fingers[3];
    return {
      shoulder,
      elbow,
      hand,
      index,
      others: fingers.filter((f) => f !== index),
    };
  };
  const right = makeArm(-1);
  const left = makeArm(1);
  const strap = mesh(
    new THREE.CylinderGeometry(0.0335, 0.0335, 0.016, 28, 1, true),
    gold,
    left.hand,
  );
  strap.position.y = 0.03;
  const dial = mesh(
    new THREE.CylinderGeometry(0.017, 0.017, 0.009, 24),
    gold,
    left.hand,
  );
  dial.rotation.x = Math.PI / 2;
  dial.position.set(0, 0.03, 0.033);

  // Legs.
  const TROUSER = [
    [0.075, 0.03, 0.03, 800, 0],
    [0.055, 0.075, 0.075, 805, 0],
    [0, 0.094, 0.1, 830, 0],
    [-0.12, 0.087, 0.094, 900, 0],
    [-0.26, 0.076, 0.084, 1004, 0.02],
    [-0.32, 0.073, 0.081, 1050, 0.2],
    [-0.38, 0.071, 0.079, 1097, 0.5],
    [-0.44, 0.069, 0.077, 1144, 0.8],
    [-0.5, 0.066, 0.075, 1191, 0.98],
    [-0.62, 0.06, 0.073, 1285, 1],
    [-0.705, 0.059, 0.074, 1340, 1],
  ];
  const trouserColumns = (s: number) =>
    s > 0
      ? [
          [610, 458],
          [613, 456],
          [623, 447],
          [636, 438],
          [647, 432],
          [655, 426],
          [659, 422],
        ]
      : [
          [441, 625],
          [439, 627],
          [430, 634],
          [417, 643],
          [407, 647],
          [398, 651],
          [392, 656],
        ];
  const makeLeg = (s: number) => {
    const hip = new THREE.Bone();
    hip.position.set(s * 0.1, -0.04, 0);
    hips.add(hip);
    const knee = new THREE.Bone();
    knee.position.y = -0.38;
    hip.add(knee);
    limb(
      TROUSER.map(([y, w, d, row, bend]) => {
        const [front, back] = sample(trouserColumns(s), (row - 770) / 107);
        return {
          y,
          width: w,
          front: d,
          back: -d,
          bend,
          photo: { front, back, row, half: w * 620 },
        };
      }),
      hips,
      hip,
      knee,
      hip.position,
    );
    const shoe = new THREE.Group();
    shoe.position.set(0, -0.39, 0.02);
    shoe.rotation.y = s * 0.12;
    knee.add(shoe);
    const toe = mesh(new THREE.SphereGeometry(0.055, 28, 18), leather, shoe);
    toe.scale.set(0.95, 0.72, 1.75);
    toe.position.set(0, 0.044, 0.072);
    const heel = mesh(new THREE.SphereGeometry(0.055, 28, 18), leather, shoe);
    heel.scale.set(0.9, 0.95, 1.15);
    heel.position.set(0, 0.056, -0.012);
    const base = mesh(
      new RoundedBoxGeometry(0.088, 0.018, 0.232, 4, 0.009),
      sole,
      shoe,
    );
    base.position.set(0, 0.009, 0.04);
    return { hip, knee };
  };
  const legR = makeLeg(-1);
  const legL = makeLeg(1);

  // Two-bone reach: puts a palm on the keyboard whatever the shoulder is doing.
  const DOWN = new THREE.Vector3(0, -1, 0);
  const X_AXIS = new THREE.Vector3(1, 0, 0);
  const UPPER_ARM = 0.27;
  const FOREARM = 0.282;
  const reach = new THREE.Vector3();
  const along = new THREE.Vector3();
  const side = new THREE.Vector3();
  const bend = new THREE.Vector3();
  const aimUpper = new THREE.Quaternion();
  const aimLower = new THREE.Quaternion();
  const aimHand = new THREE.Quaternion();
  const palmDown = new THREE.Quaternion();
  const wrist = new THREE.Euler();
  const typeWith = (
    arm: typeof right,
    s: number,
    weight: number,
    tap: number,
  ) => {
    if (weight < 0.001) return;
    // The laptop's keys, seen from his chair, in the leaning torso's own space.
    reach.set(
      s * 0.088,
      KEYS.y - hips.position.y + Math.max(0, Math.sin(tap)) * 0.006,
      KEYS.z,
    );
    reach.applyAxisAngle(X_AXIS, -torso.rotation.x).sub(arm.shoulder.position);
    const d = Math.min(reach.length(), (UPPER_ARM + FOREARM) * 0.995);
    along.copy(reach).normalize();
    const near = (UPPER_ARM ** 2 + d ** 2 - FOREARM ** 2) / (2 * d);
    side.set(s, -0.35, 0).addScaledVector(along, -side.dot(along)).normalize();
    bend
      .copy(along)
      .multiplyScalar(near)
      .addScaledVector(
        side,
        Math.sqrt(Math.max(0, UPPER_ARM ** 2 - near ** 2)),
      );
    aimUpper.setFromUnitVectors(DOWN, side.copy(bend).normalize());
    side.copy(along).multiplyScalar(d).sub(bend).normalize();
    side.applyQuaternion(aimLower.copy(aimUpper).invert());
    aimLower.setFromUnitVectors(DOWN, side);
    // Fingers forward and a little inwards, palm to the keys.
    palmDown.setFromEuler(
      wrist.set(-Math.PI / 2 - torso.rotation.x + 0.12, 0, -s * 0.18),
    );
    aimHand.copy(aimUpper).multiply(aimLower).invert().multiply(palmDown);
    arm.shoulder.quaternion.slerp(aimUpper, weight);
    arm.elbow.quaternion.slerp(aimLower, weight);
    arm.hand.quaternion.slerp(aimHand, weight);
    [arm.index, ...arm.others].forEach((f, i) => {
      f.rotation.x = mix(
        f.rotation.x,
        0.42 + Math.max(0, Math.sin(tap * 2 + i * 1.9)) * 0.3,
        weight,
      );
    });
  };

  function pose(p: Pose, t: number) {
    const stride = Math.sin(t * 8.5) * p.walk;
    hips.position.y =
      mix(0.81, 0.53, p.sit) + Math.abs(Math.cos(t * 8.5)) * 0.018 * p.walk;
    const breath = Math.sin(t * 1.6) * 0.006;
    torso.scale.y = 1 + breath;
    torso.rotation.x = mix(0.0, 0.1, p.sit * p.type);

    ([legR, legL] as const).forEach((l, i) => {
      const s = i ? -stride : stride;
      l.hip.rotation.x = mix(s * 0.5, -Math.PI / 2 + 0.06, p.sit);
      l.hip.rotation.z = mix(0, (i ? 1 : -1) * 0.09, p.sit);
      l.knee.rotation.x = mix(
        Math.max(0, -s) * 0.75,
        Math.PI / 2 - 0.02,
        p.sit,
      );
    });

    const idle = Math.sin(t * 1.3) * 0.03;

    right.shoulder.rotation.set(
      (stride * 0.42 + idle) * (1 - p.point) - 0.12 * p.point,
      0,
      mix(-0.12, -1.32 + Math.sin(t * 1.7) * 0.03, p.point),
    );
    right.elbow.rotation.set(mix(-0.16, -0.22, p.point), 0, 0);

    left.shoulder.rotation.set(
      mix(-stride * 0.42 - idle, -0.12, p.wave),
      0,
      mix(0.12, 2.2, p.wave),
    );
    left.elbow.rotation.set(
      mix(-0.16, -0.1, p.wave),
      0,
      mix(0, 0.55 + Math.sin(t * 7) * 0.36, p.wave),
    );

    // The thumb sits on the inner side of the hand, so the wrist turns it:
    // forward at rest, up when pointing, to the head waving.
    right.hand.rotation.set(0, mix(-Math.PI / 2, -Math.PI, p.point), 0);
    left.hand.rotation.set(0, mix(Math.PI / 2, Math.PI, p.wave), 0);
    for (const f of [left.index, ...left.others]) f.rotation.x = 0.12;
    for (const f of right.others) f.rotation.x = mix(0.12, 2.1, p.point);
    right.index.rotation.x = mix(0.12, 0, p.point);
    right.index.scale.y = mix(1, 1.35, p.point);
    typeWith(right, -1, p.type * (1 - p.point), t * 7.5);
    typeWith(left, 1, p.type * (1 - p.wave), t * 6.5 + 1.7);

    head.rotation.y = p.headYaw;
    head.rotation.x = p.headPitch + mix(0, 0.1, p.type);
    head.rotation.z = Math.sin(t * 0.9) * 0.02;
  }

  return { root, head, pose };
}
