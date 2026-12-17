"use client";

import { useEffect, useState, type ReactNode } from "react";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

/** Dubai first, matching profile.location's "Dubai, UAE | Pune, India" order. */
const CLOCK_ZONES = [
  { timeZone: "Asia/Dubai", label: "DXB" },
  { timeZone: "Asia/Kolkata", label: "IST" },
] as const;

function formatZoneTime(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(date);
}

/**
 * One unbroken segment with its slash in the left gutter. The wrapper clips the
 * first gutter of every line, so a wrapped chip never shows a stray slash.
 */
function Segment({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("relative whitespace-nowrap pl-6", className)}>
      <span
        className="absolute inset-y-0 left-0 w-6 text-center text-hairline-strong"
        aria-hidden
      >
        /
      </span>
      {children}
    </span>
  );
}

/** Live local clock — the HUD detail that tells a visitor this is a real person's machine. */
export function StatusChip() {
  const [times, setTimes] = useState<string[] | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTimes(CLOCK_ZONES.map((z) => formatZoneTime(now, z.timeZone)));
    };

    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hud inline-flex items-center gap-2.5 rounded-full border border-hairline bg-elevated/70 px-3.5 py-1.5 backdrop-blur-md">
      <span className="pulse-dot size-1.5 shrink-0 rounded-full bg-live" aria-hidden />
      <span className="overflow-hidden">
        <span className="-ml-6 flex flex-wrap gap-y-1">
          <Segment className="text-ink/70">Open for projects</Segment>
          <Segment>{profile.location}</Segment>
          {/* Clock pair is decoration: dropped on narrow screens as one unit
              (never just one city), and aria-hidden because a ticking time
              read aloud is noise. */}
          <Segment className="hidden sm:inline">
            <span className="tabular tracking-normal" aria-hidden>
              {CLOCK_ZONES.map(
                (z, i) => `${times?.[i] ?? "--:--"} ${z.label}`,
              ).join("  ")}
            </span>
          </Segment>
        </span>
      </span>
    </div>
  );
}
