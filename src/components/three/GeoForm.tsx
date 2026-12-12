"use client";

import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";

/**
 * The hero's abstract centerpiece: a low-poly icosahedron with a noise-
 * displaced surface, dark and metallic, rimmed by a lime wireframe shell
 * instead of a real bloom pass — cheap, and enough to read as "advanced
 * AI system" without the glowing-gradient cliché the brand brief rules out.
 */
export function GeoForm({ animate }: { animate: boolean }) {
  const spinRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!animate || !spinRef.current) return;
    spinRef.current.rotation.y += delta * 0.12;
    spinRef.current.rotation.x += delta * 0.025;
  });

  return (
    <Float
      speed={animate ? 1 : 0}
      rotationIntensity={animate ? 0.25 : 0}
      floatIntensity={animate ? 0.6 : 0}
    >
      <group ref={spinRef}>
        <mesh>
          <icosahedronGeometry args={[1.5, 4]} />
          <MeshDistortMaterial
            color="#121212"
            metalness={0.85}
            roughness={0.25}
            distort={0.35}
            speed={animate ? 1.4 : 0}
          />
        </mesh>
        <mesh scale={1.015}>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshBasicMaterial
            color="#84f718"
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>
      </group>
    </Float>
  );
}
