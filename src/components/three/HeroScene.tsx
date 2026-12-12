"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";

function PlaceholderForm() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.15;
    meshRef.current.rotation.x += delta * 0.03;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.4, 1]} />
      <meshBasicMaterial color="#84f718" wireframe />
    </mesh>
  );
}

/**
 * Canvas scaffold for the hero's 3D accent. Final geometry/material design,
 * placement in the page and guardrails (reduced motion, WebGL detection,
 * scroll-based pausing) land in follow-up commits — this is the reusable
 * `<Canvas>` wrapper the rest build on.
 */
export function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={0.6} />
      <PlaceholderForm />
    </Canvas>
  );
}
