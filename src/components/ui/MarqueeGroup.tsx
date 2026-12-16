"use client";

import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Stacks marquee rows under one pause/play button. The rows themselves stay
 * server-rendered; `data-paused` stops their CSS animation (see globals.css).
 */
export function MarqueeGroup({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;

  return (
    <div data-paused={paused} className="marquee-group">
      <div className="space-y-6">{children}</div>
      {/* Reduced motion already holds the rows still, so nothing to pause. */}
      <div className="shell mt-8 flex justify-end motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? "Play logo animation" : "Pause logo animation"}
          className="grid size-11 place-items-center rounded-full border border-hairline bg-elevated text-muted transition-colors hover:text-gold"
        >
          <Icon className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
