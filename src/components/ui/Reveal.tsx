"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
};

const MOTION_TAG = {
  div: motion.div,
  li: motion.li,
  section: motion.section,
} as const;

/** Mirrors globals.css's --ease-reveal cubic-bezier(0.22, 1, 0.36, 1). */
const EASE_REVEAL = [0.22, 1, 0.36, 1] as const;

const VARIANTS: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

/**
 * Scroll reveal via Framer Motion's whileInView.
 *
 * `prefers-reduced-motion` is honoured by the root `MotionConfig
 * reducedMotion="user"` (see layout.tsx), which keeps this same element tree
 * on server and client and just suppresses the transition, plus the CSS
 * media query in globals.css as a backstop. Branching to a different element
 * here would make the server and first client render structurally different
 * and trigger a hydration mismatch, since the server can't know the client's
 * actual media-query preference.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: Props) {
  const MotionTag = MOTION_TAG[as];

  return (
    <MotionTag
      className={cn("motion-reveal", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={VARIANTS}
      transition={{ duration: 0.9, ease: EASE_REVEAL, delay }}
    >
      {children}
    </MotionTag>
  );
}
