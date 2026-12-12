"use client";

import { Canvas } from "@react-three/fiber";
import { GeoForm } from "@/components/three/GeoForm";

/**
 * The hero's atmospheric 3D layer: a dark, slowly auto-rotating distorted
 * icosahedron with a lime wireframe rim, sitting behind the headline as
 * depth rather than a focal point. Guardrails (reduced motion, WebGL
 * detection, scroll-based pausing) land in the next commit.
 */
export function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} />
      <pointLight position={[-4, 1.5, -2]} color="#84f718" intensity={18} distance={10} />
      <GeoForm animate />
    </Canvas>
  );
}
