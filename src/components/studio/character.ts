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

/**
 * A stylised figure of Shabbir: ivory-and-gold topi, full beard, aviators,
 * navy blazer. Origin is the floor between his feet, facing +z.
 */
export function createCharacter() {
  const root = new THREE.Group();
  const std = (color: number, roughness = 0.7, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, ...extra });

  const skin = std(0xb9805a, 0.6);
  const hair = std(0x2a1f19, 0.95);
  const navy = std(0x1f2c52, 0.72);
  const navyDark = std(0x17213f, 0.72);
  const shirt = std(0x9fbfe6, 0.75);
  const tie = std(0x131a30, 0.5);
  const trousers = std(0x1b2036, 0.8);
  const shoe = std(0x3a2417, 0.35);
  const gold = std(0xd9ad62, 0.25, { metalness: 0.9 });
  const lens = new THREE.MeshPhysicalMaterial({
    color: 0x1a100c,
    roughness: 0.1,
    metalness: 0.2,
    clearcoat: 1,
  });

  const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, parent: THREE.Object3D) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  const hips = new THREE.Group();
  root.add(hips);

  // Torso: one lathe, flattened front to back, so the blazer has a real waist.
  const torso = new THREE.Group();
  hips.add(torso);
  const profile: [number, number][] = [
    [0, -0.08],
    [0.2, -0.08],
    [0.212, 0.02],
    [0.196, 0.15],
    [0.214, 0.3],
    [0.222, 0.4],
    [0.19, 0.48],
    [0.1, 0.535],
    [0, 0.545],
  ];
  const body = mesh(
    new THREE.LatheGeometry(
      new THREE.SplineCurve(profile.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(40),
      56,
    ),
    navy,
    torso,
  );
  body.scale.z = 0.7;

  // Shirt, tie and lapels are strips laid on the real chest surface.
  const outline = new THREE.SplineCurve(profile.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(120);
  const radiusAt = (y: number) => {
    let best = outline[0];
    for (const p of outline) if (p.x > 0.05 && Math.abs(p.y - y) < Math.abs(best.y - y)) best = p;
    return best.x;
  };
  type Edge = [y: number, left: number, right: number];
  const strip = (edges: Edge[], lift: number, mat: THREE.Material) => {
    const rows = 28;
    const cols = 10;
    const g = new THREE.PlaneGeometry(1, 1, cols, rows);
    const p = g.attributes.position;
    const top = edges[0][0];
    const bottom = edges[edges.length - 1][0];
    for (let r = 0; r <= rows; r++) {
      const y = mix(top, bottom, r / rows);
      let k = 0;
      while (k < edges.length - 2 && y < edges[k + 1][0]) k++;
      const [ya, la, ra] = edges[k];
      const [yb, lb, rb] = edges[k + 1];
      const f = (y - ya) / (yb - ya);
      const rad = radiusAt(y) + lift;
      for (let q = 0; q <= cols; q++) {
        const x = mix(mix(la, lb, f), mix(ra, rb, f), q / cols);
        p.setXYZ(r * (cols + 1) + q, x, y, Math.sqrt(Math.max(0, rad * rad - x * x)) * 0.7);
      }
    }
    g.computeVertexNormals();
    return mesh(g, mat, torso);
  };
  shirt.side = tie.side = navyDark.side = THREE.DoubleSide;
  strip([[0.515, -0.07, 0.07], [0.44, -0.085, 0.085], [0.17, -0.004, 0.004]], 0.004, shirt);
  strip([[0.512, -0.02, 0.02], [0.478, -0.013, 0.013], [0.27, -0.026, 0.026], [0.2, -0.006, 0.006]], 0.009, tie);
  [-1, 1].forEach((s) => {
    const inner: [number, number][] = [[0.515, 0.062], [0.44, 0.078], [0.165, 0.002]];
    const outer = [0.1, 0.136, 0.02];
    strip(
      inner.map(([y, x], i): Edge => (s > 0 ? [y, x, outer[i]] : [y, -outer[i], -x])),
      0.013,
      navyDark,
    );
    const collar = mesh(new RoundedBoxGeometry(0.075, 0.05, 0.02, 2, 0.008), shirt, torso);
    collar.position.set(s * 0.043, 0.535, 0.088);
    collar.rotation.set(-0.5, 0, s * 0.62);
  });
  [0.13, 0.06].forEach((y) => {
    const b = mesh(new THREE.SphereGeometry(0.011, 14, 10), gold, torso);
    b.position.set(0.012, y, 0.146);
  });

  const neck = mesh(new THREE.CylinderGeometry(0.058, 0.068, 0.12, 24), skin, torso);
  neck.position.y = 0.58;

  // Head.
  const head = new THREE.Group();
  head.position.y = 0.76;
  head.scale.setScalar(0.93);
  torso.add(head);
  const skull = mesh(new THREE.SphereGeometry(0.165, 48, 36), skin, head);
  skull.scale.set(0.95, 1.12, 1);
  [-1, 1].forEach((s) => {
    const ear = mesh(new THREE.SphereGeometry(0.036, 18, 14), skin, head);
    ear.scale.set(0.45, 1, 0.7);
    ear.position.set(s * 0.158, -0.005, -0.01);
    const side = mesh(new RoundedBoxGeometry(0.022, 0.06, 0.06, 2, 0.01), hair, head);
    side.position.set(s * 0.15, -0.045, 0.035);
  });

  // Beard: a sphere cut above the jaw, plus a fuller chin and moustache.
  const beard = mesh(
    new THREE.SphereGeometry(0.172, 48, 24, 0, Math.PI * 2, Math.PI * 0.58, Math.PI * 0.42),
    hair,
    head,
  );
  beard.scale.set(0.97, 1.2, 1.04);
  beard.position.set(0, -0.004, 0.006);
  const chin = mesh(new THREE.SphereGeometry(0.106, 32, 24), hair, head);
  chin.scale.set(1.08, 0.8, 0.82);
  chin.position.set(0, -0.145, 0.074);
  [-1, 1].forEach((s) => {
    const mo = mesh(new THREE.CapsuleGeometry(0.0135, 0.05, 6, 12), hair, head);
    mo.rotation.z = Math.PI / 2 + s * 0.32;
    mo.position.set(s * 0.034, -0.062, 0.168);
    const brow = mesh(new THREE.CapsuleGeometry(0.009, 0.044, 4, 10), hair, head);
    brow.rotation.z = Math.PI / 2 - s * 0.04;
    brow.position.set(s * 0.06, 0.077, 0.146);
  });
  const smile = mesh(
    new THREE.TorusGeometry(0.032, 0.006, 10, 24, Math.PI),
    std(0xeadbc4, 0.3),
    head,
  );
  smile.rotation.z = Math.PI;
  smile.scale.set(1.1, 0.3, 0.6);
  smile.position.set(0, -0.084, 0.174);
  const nose = mesh(new THREE.SphereGeometry(0.024, 18, 14), skin, head);
  nose.scale.set(0.85, 1.25, 1.1);
  nose.position.set(0, -0.012, 0.17);

  // Aviators.
  [-1, 1].forEach((s) => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.04, 0.026);
    shape.quadraticCurveTo(0, 0.034, 0.04, 0.026);
    shape.quadraticCurveTo(0.045, -0.024, 0.008, -0.036);
    shape.quadraticCurveTo(-0.042, -0.034, -0.04, 0.026);
    const g = new THREE.Group();
    g.position.set(s * 0.058, 0.03, 0.163);
    g.rotation.y = s * 0.24;
    g.scale.x = s;
    head.add(g);
    const l = mesh(new THREE.ShapeGeometry(shape, 16), lens, g);
    lens.side = THREE.DoubleSide;
    l.castShadow = false;
    const pts = shape.getPoints(14).map((p) => new THREE.Vector3(p.x, p.y, 0.001));
    mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 48, 0.0032, 6, true),
      gold,
      g,
    );
    const arm = mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.16, 6), gold, head);
    arm.rotation.x = Math.PI / 2;
    arm.rotation.z = -s * 0.16;
    arm.position.set(s * 0.134, 0.043, 0.07);
  });
  const bridge = mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.04, 6), gold, head);
  bridge.rotation.z = Math.PI / 2;
  bridge.position.set(0, 0.05, 0.172);

  // Topi: a tapered drum with a softly domed crown.
  const topiMat = std(0xd6d0c4, 0.9, { map: topiTexture() });
  const topi = new THREE.Group();
  topi.position.set(0, 0.074, -0.012);
  topi.rotation.x = -0.13;
  head.add(topi);
  const drum = mesh(new THREE.CylinderGeometry(0.142, 0.17, 0.112, 56, 1, true), topiMat, topi);
  drum.position.y = 0.056;
  const crown = mesh(
    new THREE.SphereGeometry(0.1425, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    topiMat,
    topi,
  );
  crown.scale.y = 0.36;
  crown.position.y = 0.111;

  // Arms.
  const makeArm = (s: number) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(s * 0.205, 0.415, 0);
    torso.add(shoulder);
    mesh(new THREE.SphereGeometry(0.068, 24, 18), navy, shoulder);
    const upper = mesh(new THREE.CylinderGeometry(0.068, 0.056, 0.27, 24), navy, shoulder);
    upper.position.y = -0.135;
    const elbow = new THREE.Group();
    elbow.position.y = -0.27;
    shoulder.add(elbow);
    mesh(new THREE.SphereGeometry(0.057, 20, 16), navy, elbow);
    const lower = mesh(new THREE.CylinderGeometry(0.055, 0.047, 0.22, 24), navy, elbow);
    lower.position.y = -0.11;
    const cuff = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 24), shirt, elbow);
    cuff.position.y = -0.23;
    const hand = new THREE.Group();
    hand.position.y = -0.27;
    elbow.add(hand);
    const palm = mesh(new THREE.SphereGeometry(0.044, 20, 16), skin, hand);
    palm.scale.set(0.95, 1.15, 0.55);
    // Each finger hangs from its own knuckle so it can curl towards the palm (-z).
    const fingers = Array.from({ length: 4 }, (_, i) => {
      const knuckle = new THREE.Group();
      knuckle.position.set((i - 1.5) * 0.02, -0.036 + Math.abs(i - 1.5) * 0.006, 0);
      hand.add(knuckle);
      mesh(new THREE.CapsuleGeometry(0.0095, 0.04, 4, 8), skin, knuckle).position.y = -0.026;
      return knuckle;
    });
    const thumb = mesh(new THREE.CapsuleGeometry(0.011, 0.03, 4, 8), skin, hand);
    thumb.position.set(-s * 0.044, -0.012, 0.008);
    thumb.rotation.z = -s * 0.7;
    // The index finger is the one beside the thumb.
    const index = s > 0 ? fingers[0] : fingers[3];
    return { shoulder, elbow, hand, index, others: fingers.filter((f) => f !== index) };
  };
  const right = makeArm(-1);
  const left = makeArm(1);
  const watch = mesh(new THREE.TorusGeometry(0.049, 0.009, 10, 28), gold, left.elbow);
  watch.rotation.x = Math.PI / 2;
  watch.position.y = -0.205;

  // Legs.
  const makeLeg = (s: number) => {
    const hip = new THREE.Group();
    hip.position.set(s * 0.095, -0.04, 0);
    hips.add(hip);
    mesh(new THREE.SphereGeometry(0.092, 20, 16), trousers, hip);
    const thigh = mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.38, 24), trousers, hip);
    thigh.position.y = -0.19;
    const knee = new THREE.Group();
    knee.position.y = -0.38;
    hip.add(knee);
    mesh(new THREE.SphereGeometry(0.07, 20, 16), trousers, knee);
    const shin = mesh(new THREE.CylinderGeometry(0.069, 0.058, 0.34, 24), trousers, knee);
    shin.position.y = -0.17;
    const foot = mesh(new RoundedBoxGeometry(0.1, 0.07, 0.23, 4, 0.032), shoe, knee);
    foot.position.set(0, -0.355, 0.045);
    return { hip, knee };
  };
  const legR = makeLeg(-1);
  const legL = makeLeg(1);

  function pose(p: Pose, t: number) {
    const stride = Math.sin(t * 8.5) * p.walk;
    hips.position.y = mix(0.81, 0.53, p.sit) + Math.abs(Math.cos(t * 8.5)) * 0.018 * p.walk;
    const breath = Math.sin(t * 1.6) * 0.006;
    torso.scale.y = 1 + breath;
    torso.rotation.x = mix(0.0, 0.1, p.sit * p.type);

    ([legR, legL] as const).forEach((l, i) => {
      const s = i ? -stride : stride;
      l.hip.rotation.x = mix(s * 0.5, -Math.PI / 2 + 0.06, p.sit);
      l.hip.rotation.z = mix(0, (i ? 1 : -1) * 0.09, p.sit);
      l.knee.rotation.x = mix(Math.max(0, -s) * 0.75, Math.PI / 2 - 0.02, p.sit);
    });

    const tapR = Math.sin(t * 15) * 0.05 * p.type;
    const tapL = Math.sin(t * 13 + 1.7) * 0.05 * p.type;
    const idle = Math.sin(t * 1.3) * 0.03;

    right.shoulder.rotation.set(
      mix(stride * 0.42 + idle, -0.62, p.type) * (1 - p.point) - 0.12 * p.point,
      0,
      mix(mix(-0.12, 0.02, p.type), -1.32 + Math.sin(t * 1.7) * 0.03, p.point),
    );
    right.elbow.rotation.x = mix(mix(-0.16, -0.92 + tapR, p.type), -0.22, p.point);

    left.shoulder.rotation.set(
      mix(mix(-stride * 0.42 - idle, -0.62, p.type), -0.12, p.wave),
      0,
      mix(mix(0.12, -0.02, p.type), 2.2, p.wave),
    );
    left.elbow.rotation.set(
      mix(mix(-0.16, -0.92 + tapL, p.type), -0.1, p.wave),
      0,
      mix(0, 0.55 + Math.sin(t * 7) * 0.36, p.wave),
    );

    // The thumb sits on the inner side of the hand, so the wrist turns it:
    // forward at rest, inwards on the keys, up when pointing, to the head waving.
    right.hand.rotation.y = mix(mix(-Math.PI / 2, 0, p.type), -Math.PI, p.point);
    left.hand.rotation.y = mix(mix(Math.PI / 2, 0, p.type), Math.PI, p.wave);
    for (const f of right.others) f.rotation.x = mix(0.12, 2.1, p.point);
    right.index.rotation.x = mix(0.12, 0, p.point);
    right.index.scale.y = mix(1, 1.35, p.point);

    head.rotation.y = p.headYaw;
    head.rotation.x = p.headPitch + mix(0, 0.1, p.type);
    head.rotation.z = Math.sin(t * 0.9) * 0.02;
  }

  return { root, head, pose };
}
