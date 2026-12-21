"use client";

import { useEffect, useState } from "react";
import {
  openingPhase,
  openingPlays,
  openingReadiness,
  setOpeningPhase,
} from "@/lib/opening";

/**
 * Counted from the moment the page was requested, not from when scripts woke
 * up: a flight that cannot start early is skipped rather than surprising a
 * visitor who is already reading.
 */
const GIVE_UP_MS = 4500;

/**
 * Counts the opening flight's download in a hairline across the top, then
 * starts it. The page itself is never covered: its copy is readable from the
 * first paint, and the flight plays behind it once it is fully loaded.
 */
export function Preloader() {
  const [progress, setProgress] = useState<number | null>(null);

  useEffect(() => {
    if (!openingPlays()) {
      setOpeningPhase("done");
      return;
    }

    let frame = requestAnimationFrame(function step() {
      const share = openingReadiness();
      setProgress(share);
      // Skipped or scrolled away while loading: stop counting.
      if (openingPhase() !== "loading") return setProgress(null);
      if (share < 1 && performance.now() < GIVE_UP_MS) {
        frame = requestAnimationFrame(step);
        return;
      }
      // Only a fully loaded flight plays: a half-loaded one would stall.
      setOpeningPhase(share === 1 ? "flying" : "done");
      setProgress(null);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  if (progress === null) return null;

  return (
    <div aria-hidden className="fixed inset-x-0 top-0 z-90 h-0.5">
      <div
        className="h-full bg-gold transition-[width] duration-200 ease-linear"
        style={{ width: `${Math.round(progress * 100)}%` }}
      />
    </div>
  );
}
