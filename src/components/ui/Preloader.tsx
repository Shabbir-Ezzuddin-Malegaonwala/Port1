"use client";

import { useEffect, useState } from "react";
import {
  openingPhase,
  openingPlays,
  openingReadiness,
  setOpeningPhase,
} from "@/lib/opening";
import { cn } from "@/lib/utils";

const BOOT_LINES = [
  "init · design system",
  "mount · case studies",
  "link · github / projects",
  "ready",
];

const RUN_MS = 1200;
const FADE_MS = 450;
/** A connection too slow for the opening flight goes straight to the page. */
const GIVE_UP_MS = 5000;

/**
 * Short boot sequence. Ahead of the opening flight it counts the real download,
 * then starts it. Elsewhere it runs once per session, capped at ~1.6s including
 * the fade, and is skipped for reduced-motion visitors and repeat arrivals.
 */
export function Preloader() {
  const [state, setState] = useState<"idle" | "running" | "leaving">("idle");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("booted") === "1";
    } catch {
      seen = false;
    }
    const opening = openingPlays();
    if (!opening) {
      setOpeningPhase("done");
      if (reduced || seen) return;
    }

    setState("running");
    document.body.style.overflow = "hidden";

    let done: ReturnType<typeof setTimeout> | undefined;
    // Only a fully loaded flight plays: a half-loaded one would stall the page.
    const leave = (ready: boolean) => {
      setState("leaving");
      if (opening && openingPhase() === "loading")
        setOpeningPhase(ready ? "flying" : "done");
      done = setTimeout(() => {
        setState("idle");
        document.body.style.overflow = "";
        try {
          sessionStorage.setItem("booted", "1");
        } catch {
          // Storage blocked: the boot screen simply shows again next load.
        }
      }, FADE_MS);
    };

    const started = performance.now();
    let frame = requestAnimationFrame(function step() {
      const elapsed = performance.now() - started;
      const loaded = opening ? openingReadiness() : 1;
      const share = Math.min(1, elapsed / RUN_MS, loaded);
      setProgress(Math.floor(share * 100));
      const skipped = opening && openingPhase() === "done";
      if (share < 1 && elapsed < GIVE_UP_MS && !skipped)
        frame = requestAnimationFrame(step);
      else leave(share === 1);
    });

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(done);
      document.body.style.overflow = "";
    };
  }, []);

  if (state === "idle") return null;

  return (
    <div
      aria-hidden
      className={cn(
        "fixed inset-0 z-80 grid place-items-center bg-canvas transition-opacity duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
        state === "leaving" ? "pointer-events-none opacity-0" : "opacity-100",
      )}
    >
      <div className="w-full max-w-sm px-8">
        <div className="flex items-baseline justify-between">
          <span className="hud">S.E.M.</span>
          <span className="tabular text-4xl text-gold">
            {String(progress).padStart(3, "0")}
          </span>
        </div>

        <div className="mt-4 h-px w-full bg-hairline">
          <div
            className="h-px bg-gold transition-[width] duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        <ul className="mt-5 space-y-1.5">
          {BOOT_LINES.map((line, i) => (
            <li
              key={line}
              className="hud flex items-center gap-2 transition-opacity duration-300"
              style={{ opacity: progress > (i + 1) * 22 ? 1 : 0.18 }}
            >
              <span className="text-gold">
                {progress > (i + 1) * 22 ? "✓" : "·"}
              </span>
              {line}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
