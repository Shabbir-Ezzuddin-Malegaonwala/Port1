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

/**
 * Renders the real `target` (so static HTML is correct), then counts up to it
 * once. The trigger margin fires just before the surrounding Reveal fades in,
 * which hides the drop to 0; reduced motion never leaves the target.
 */
export function AnimatedMetric({ target, suffix = "", className }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px 40px 0px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const controls = animate(0, [0, 0, target], {
      duration: 1.5,
      times: [0, 0.2, 1],
      ease: ["linear", EASE_REVEAL],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target, reduceMotion]);

  return (
    <p ref={ref} className={className}>
      {display}
      {suffix}
    </p>
  );
}
