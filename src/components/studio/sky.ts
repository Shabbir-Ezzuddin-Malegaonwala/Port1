import * as THREE from "three";

/** Seconds each part of the day lasts, cross-fade included. */
const PHASE_SECONDS = 15;
/** How far either side of a phase's midpoint its look holds still. */
const HOLD = 0.22;

type Hour = {
  /** Sky gradient, from the skyline up. */
  sky: [number, number, number, number];
  /** Multiplies the dusk photograph outside, so the view follows the hour. */
  view: number;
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
    view: 0xffffff,
    stars: 0,
    hemi: [0x8fa5d8, 0.6],
    key: [0xffe2ba, 1.65],
    rim: [0x7fa0ff, 8],
  },
  {
    sky: [0x2a3358, 0x151d3e, 0x0c1229, 0x060917],
    view: 0x6f7aa0,
    stars: 1,
    hemi: [0x7488c8, 0.48],
    key: [0xffd9a8, 1.45],
    rim: [0x5f82ff, 9],
  },
  {
    sky: [0xf0c39a, 0xb39bb0, 0x6f8fbe, 0x3d62a0],
    view: 0xf0dcc8,
    stars: 0,
    hemi: [0xb8c4dc, 0.68],
    key: [0xffeed2, 1.75],
    rim: [0xffd2a6, 6.5],
  },
  {
    sky: [0xa9c8de, 0x7eaed6, 0x4f8ac4, 0x2f66a6],
    view: 0xdde6f2,
    stars: 0,
    hemi: [0xb4c8ea, 0.75],
    key: [0xfff4e4, 1.8],
    rim: [0xa6c6ff, 7],
  },
];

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

/** The city photograph: tinted by the hour, dimmed towards the copy column like the sky. */
const viewFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uTint;
  uniform float uDim;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec4 vClip;

  void main() {
    vec3 col = texture2D(uMap, vUv).rgb * uTint;
    col *= mix(uDim, 1.0, smoothstep(0.0, 0.4, vClip.x / vClip.w));
    gl_FragColor = vec4(col, uOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const parse = (h: Hour) => ({
  ...h,
  sky: h.sky.map((c) => new THREE.Color(c)),
  view: new THREE.Color(h.view),
  hemiColor: new THREE.Color(h.hemi[0]),
  keyColor: new THREE.Color(h.key[0]),
  rimColor: new THREE.Color(h.rim[0]),
});

/** Everything outside the window, and the daylight it sends into the room. */
export function createSky(view: THREE.Texture, viewReady: Promise<unknown>) {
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

  // The photograph is 8:3; sized to fill the window from every station that sees it.
  const viewUniforms = {
    uMap: { value: view },
    uTint: { value: new THREE.Color(1, 1, 1) },
    uDim: uniforms.uDim,
    uOpacity: { value: 0 },
  };
  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 7.5),
    new THREE.ShaderMaterial({
      uniforms: viewUniforms,
      vertexShader: skyVertex,
      fragmentShader: viewFragment,
      transparent: true,
      depthWrite: false,
    }),
  );
  plate.position.set(0, 2.5, -10);
  plate.visible = false;
  root.add(plate);
  let fadeFrom = -1;
  void viewReady.then(() => {
    if (view.image) plate.visible = true;
  });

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

      viewUniforms.uTint.value.lerpColors(from.view, to.view, mix);
      if (plate.visible) {
        // Wall-clock, not scene time: a reduced-motion still has no running clock.
        const now = performance.now() / 1000;
        if (fadeFrom < 0) fadeFrom = now;
        viewUniforms.uOpacity.value = clamp01((now - fadeFrom) / 1.2);
      }

      // Parallax: the city drifts less than the camera, the sky less still.
      plate.position.x = cameraX * 0.3;
      dome.position.x = cameraX * 0.36;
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
