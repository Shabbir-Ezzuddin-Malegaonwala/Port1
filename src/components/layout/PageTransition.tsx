"use client";

import { AnimatePresence, motion, PresenceContext } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Mirrors globals.css's --ease-reveal cubic-bezier(0.22, 1, 0.36, 1). */
const EASE_REVEAL = [0.22, 1, 0.36, 1] as const;

/**
 * Brief cross-fade between routes. `children` is server-rendered content
 * passed down through the layout tree, so its reference changes on every
 * navigation regardless of route — the pathname, not `children` itself, is
 * what tells AnimatePresence a new page has arrived and keys the exit/enter.
 *
 * Always renders this same wrapper (relying on the root `MotionConfig
 * reducedMotion="user"` in layout.tsx to suppress the transition) rather than
 * branching on `useReducedMotion()` to skip the wrapper entirely — that
 * branch made the server and first client render structurally different
 * (wrapper div vs. none) and caused a hydration mismatch.
 *
 * `AnimatePresence`'s `initial={false}` (skip this wrapper's own fade-in on
 * the very first page load) works by putting `initial: false` on React's
 * `PresenceContext`, which every nested motion component reads — including
 * unrelated `whileInView` reveals deep inside `children`, for which it
 * silently cancels the initial "hidden" state (they have no `animate` prop
 * to fall back on), leaving them stuck visible before they've ever scrolled
 * into view. Resetting the context around `children` confines that flag to
 * this wrapper's own enter animation.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: EASE_REVEAL }}
      >
        <PresenceContext.Provider value={null}>
          {children}
        </PresenceContext.Provider>
      </motion.div>
    </AnimatePresence>
  );
}
