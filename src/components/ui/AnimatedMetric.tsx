"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

type Props = {
  target: number;
  suffix?: string;
  className?: string;
};

/** Mirrors globals.css's --ease-reveal cubic-bezier(0.22, 1, 0.36, 1). */
const EASE_REVEAL = [0.22, 1, 0.36, 1] as const;

/** Counts up from 0 to `target` once it scrolls into view, then appends `suffix`. */
export function AnimatedMetric({ target, suffix = "", className }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const controls = animate(0, target, {
      duration: 1.2,
      ease: EASE_REVEAL,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target, reduceMotion]);

  const shown = reduceMotion && inView ? target : display;

  return (
    <p ref={ref} className={className}>
      {shown}
      {suffix}
    </p>
  );
}
