"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { GeoForm } from "@/components/three/GeoForm";
import { CanvasErrorBoundary } from "@/components/three/CanvasErrorBoundary";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function hasWebGL() {
  return typeof window !== "undefined" && !!window.WebGLRenderingContext;
}

/**
 * The hero's atmospheric 3D layer: a dark, slowly auto-rotating distorted
 * icosahedron with a lime wireframe rim, sitting behind the headline as
 * depth rather than a focal point.
 *
 * Guardrails:
 * - No WebGL, or a runtime error from the canvas (e.g. context loss): render
 *   nothing. The hero reads fine without this layer.
 * - `prefers-reduced-motion`: checked before the first frame via a lazy
 *   `useState` initializer (not after mount), so the render loop never
 *   starts rather than starting and then being told to stop. The object
 *   renders once, in a static distorted pose.
 * - Off-screen: an IntersectionObserver on the wrapper pauses the Canvas's
 *   render loop (`frameloop="demand"`) once the hero scrolls out of view,
 *   the same visibility-driven pattern Reveal.tsx uses for scroll reveals,
 *   so the GPU isn't doing continuous work for a canvas nobody can see.
 */
export function HeroScene() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia(REDUCED_MOTION_QUERY).matches,
  );

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = (event: MediaQueryListEvent) =>
      setReducedMotion(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (!hasWebGL()) return null;

  const animate = !reducedMotion && inView;

  return (
    <div ref={wrapperRef} className="h-full w-full">
      <CanvasErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, 1.5]}
          frameloop={animate ? "always" : "demand"}
        >
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={0.5} />
          <pointLight
            position={[-4, 1.5, -2]}
            color="#84f718"
            intensity={18}
            distance={10}
          />
          <GeoForm animate={animate} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
