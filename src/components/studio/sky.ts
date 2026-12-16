import * as THREE from "three";
import { farCity, nearCity } from "./textures";

/** Seconds each part of the day lasts, cross-fade included. */
const PHASE_SECONDS = 15;
/** How far either side of a phase's midpoint its look holds still. */
const HOLD = 0.22;

type Hour = {
  /** Sky gradient, from the skyline up. */
  sky: [number, number, number, number];
  near: number;
  far: number;
  /** City windows and landmark lighting. */
  lights: number;
  stars: number;
  hemi: [color: number, intensity: number];
  key: [color: number, intensity: number];
  rim: [color: number, intensity: number];
};

/**
 * The loop, starting at sunset. Daylight is kept to what tinted glass would let
 * through: the copy column sits over this window and has to stay readable.
 */
const HOURS: Hour[] = [
  {
    sky: [0xe08a4e, 0x8a4a5c, 0x2f2a58, 0x0b1030],
    near: 0x1a1730,
    far: 0x4a3557,
    lights: 0.8,
    stars: 0,
    hemi: [0x8fa5d8, 0.6],
    key: [0xffe2ba, 1.65],
    rim: [0x7fa0ff, 8],
  },
  {
    sky: [0x2a3358, 0x151d3e, 0x0c1229, 0x060917],
    near: 0x0a0d1e,
    far: 0x161a33,
    lights: 1,
    stars: 1,
    hemi: [0x7488c8, 0.48],
    key: [0xffd9a8, 1.45],
    rim: [0x5f82ff, 9],
  },
  {
    sky: [0xf0c39a, 0xb39bb0, 0x6f8fbe, 0x3d62a0],
    near: 0x4a4f68,
    far: 0x5a5672,
    lights: 0.1,
    stars: 0,
    hemi: [0xb8c4dc, 0.68],
    key: [0xffeed2, 1.75],
    rim: [0xffd2a6, 6.5],
  },
  {
    sky: [0xa9c8de, 0x7eaed6, 0x4f8ac4, 0x2f66a6],
    near: 0x4d627f,
    far: 0x476585,
    lights: 0,
    stars: 0,
    hemi: [0xb4c8ea, 0.75],
    key: [0xfff4e4, 1.8],
    rim: [0xa6c6ff, 7],
  },
];

/** Where each disc rises and sets, in phases: 0 sunset, 1 midnight, 2 morning, 3 afternoon. */
const MOON = { rise: 0.3, span: 1.5 };
const SUN = { rise: 1.65, span: 2.76 };

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smoothstep = (t: number) => t * t * (3 - 2 * t);

const skyVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec4 vClip;
  void main() {
    vUv = uv;
    vClip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = vClip;
  }
`;

const skyFragment = /* glsl */ `
  uniform vec3 uSky[4];
  uniform float uStars;
  uniform float uTime;
  uniform float uDim;
  varying vec2 vUv;
  varying vec4 vClip;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    float y = vUv.y;
    vec3 col = mix(uSky[0], uSky[1], smoothstep(0.17, 0.31, y));
    col = mix(col, uSky[2], smoothstep(0.27, 0.48, y));
    col = mix(col, uSky[3], smoothstep(0.44, 0.8, y));

    if (uStars > 0.01) {
      // One candidate per cell of the 64 x 11 plane; most cells stay empty.
      vec2 grid = vUv * vec2(64.0, 11.0) * 2.4;
      vec2 cell = floor(grid);
      float seed = hash(cell);
      vec2 at = vec2(hash(cell + 3.1), hash(cell + 7.7)) * 0.7 + 0.15;
      float dot_ = 1.0 - smoothstep(0.02, 0.075, length(fract(grid) - at));
      float twinkle = 0.75 + 0.25 * sin(uTime * 1.6 + seed * 40.0);
      col += dot_ * step(0.6, seed) * seed * twinkle * uStars * smoothstep(0.24, 0.42, y) * 0.8;
    }

    // Dimmer towards the copy column, so its text keeps its contrast by day.
    col *= mix(uDim, 1.0, smoothstep(0.0, 0.4, vClip.x / vClip.w));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const parse = (h: Hour) => ({
  ...h,
  sky: h.sky.map((c) => new THREE.Color(c)),
  near: new THREE.Color(h.near),
  far: new THREE.Color(h.far),
  hemiColor: new THREE.Color(h.hemi[0]),
  keyColor: new THREE.Color(h.key[0]),
  rimColor: new THREE.Color(h.rim[0]),
});

/** Everything outside the window, and the daylight it sends into the room. */
export function createSky(
  pool: (w: number, h: number, color: number, opacity: number) => THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>,
) {
  const hours = HOURS.map(parse);
  const root = new THREE.Group();

  const uniforms = {
    uSky: { value: [0, 1, 2, 3].map(() => new THREE.Color()) },
    uStars: { value: 0 },
    uTime: { value: 0 },
    uDim: { value: 1 },
  };
  const dome = new THREE.Mesh(
    new THREE.PlaneGeometry(64, 11),
    new THREE.ShaderMaterial({ uniforms, vertexShader: skyVertex, fragmentShader: skyFragment }),
  );
  dome.position.set(0, 3.4, -13);
  root.add(dome);

  const layer = (w: number, h: number, y: number, z: number, city: ReturnType<typeof farCity>) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const flat = (map: THREE.Texture) => new THREE.MeshBasicMaterial({ map, transparent: true, fog: false });
    const body = new THREE.Mesh(geo, flat(city.body));
    const lights = new THREE.Mesh(geo, flat(city.lights));
    lights.material.depthWrite = false;
    lights.position.z = 0.02;
    const group = new THREE.Group();
    group.position.set(0, y, z);
    group.add(body, lights);
    root.add(group);
    return { group, body, lights };
  };
  const far = layer(52, 5.6, 0.7, -11.5, farCity());
  const near = layer(19, 7.1, 1.7, -8.5, nearCity());

  const discGeo = new THREE.CircleGeometry(0.34, 40);
  const makeDisc = (color: number, glowColor: number, glowSize: number, glowOpacity: number) => {
    const g = new THREE.Group();
    const face = new THREE.Mesh(discGeo, new THREE.MeshBasicMaterial({ color, fog: false }));
    const glow = pool(glowSize, glowSize, glowColor, glowOpacity);
    glow.material.fog = false;
    glow.position.z = -0.05;
    g.add(face, glow);
    root.add(g);
    return { g, face, glow };
  };
  const moon = makeDisc(0xfff1d6, 0xffe9c4, 4, 0.3);
  const sun = makeDisc(0xffffff, 0xffffff, 5.5, 0.42);
  const SUN_LOW = new THREE.Color(0xffb066);
  const SUN_HIGH = new THREE.Color(0xfff3d8);

  /**
   * One shared arc, offset with the camera like the sky behind it. At the hero
   * camera it crests below the nav pill and sets between his shoulder and the
   * Burj Al Arab. Phones have less clear sky, so the arc is flatter there.
   */
  const travel = (disc: THREE.Group, q: number, cameraX: number, compact: boolean) => {
    const height = Math.sin(clamp01(q) * Math.PI);
    disc.visible = height > 0.01;
    disc.position.set(
      -6.6 + 7.24 * q + cameraX * 0.36,
      compact ? -0.1 + 2 * height : -0.6 + 3.45 * height,
      -12.8,
    );
    return height;
  };

  let from = hours[0];
  let to = hours[0];
  let mix = 0;

  return {
    root,
    update(time: number, cameraX: number, compact: boolean) {
      // Wrapped twice, so a negative time still lands inside the loop.
      const phase = (((time / PHASE_SECONDS) % hours.length) + hours.length) % hours.length;
      const index = Math.floor(phase);
      from = hours[index];
      to = hours[(index + 1) % hours.length];
      mix = smoothstep(clamp01((phase - index - HOLD) / (1 - 2 * HOLD)));

      for (let i = 0; i < 4; i++) uniforms.uSky.value[i].lerpColors(from.sky[i], to.sky[i], mix);
      uniforms.uStars.value = THREE.MathUtils.lerp(from.stars, to.stars, mix);
      uniforms.uTime.value = time;
      uniforms.uDim.value = compact ? 1 : 0.2;

      near.body.material.color.lerpColors(from.near, to.near, mix);
      far.body.material.color.lerpColors(from.far, to.far, mix);
      const lights = THREE.MathUtils.lerp(from.lights, to.lights, mix);
      near.lights.material.opacity = far.lights.material.opacity = lights;
      near.lights.visible = far.lights.visible = lights > 0.01;

      // Parallax between the layers.
      near.group.position.x = 0.6 + cameraX * 0.12;
      far.group.position.x = cameraX * 0.3;
      dome.position.x = cameraX * 0.36;

      travel(moon.g, (phase - MOON.rise) / MOON.span, cameraX, compact);
      // The sun sets just after the loop wraps, so count sunset as hour four too.
      const day = phase < 1 ? phase + hours.length : phase;
      const height = travel(sun.g, (day - SUN.rise) / SUN.span, cameraX, compact);
      sun.face.material.color.lerpColors(SUN_LOW, SUN_HIGH, clamp01(height * 1.6 - 0.6));
      sun.glow.material.color.copy(sun.face.material.color);
      // At dawn it rises beside the copy, so the glow builds with it.
      sun.glow.material.opacity = 0.42 * clamp01((day - SUN.rise) * 1.2);
    },
    /** Subtle: the lamps still carry the room, the window only tips the balance. */
    applyTo(hemi: THREE.HemisphereLight, key: THREE.DirectionalLight, rim: THREE.PointLight) {
      hemi.color.lerpColors(from.hemiColor, to.hemiColor, mix);
      hemi.intensity = THREE.MathUtils.lerp(from.hemi[1], to.hemi[1], mix);
      key.color.lerpColors(from.keyColor, to.keyColor, mix);
      key.intensity = THREE.MathUtils.lerp(from.key[1], to.key[1], mix);
      rim.color.lerpColors(from.rimColor, to.rimColor, mix);
      rim.intensity = THREE.MathUtils.lerp(from.rim[1], to.rim[1], mix);
    },
  };
}
