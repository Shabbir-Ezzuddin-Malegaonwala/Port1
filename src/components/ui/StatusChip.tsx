"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";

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
    <div className="hud inline-flex flex-wrap items-center gap-2.5 rounded-full border border-hairline bg-elevated/70 px-3.5 py-1.5 backdrop-blur-md">
      <span className="pulse-dot size-1.5 rounded-full bg-live" aria-hidden />
      <span className="text-ink/70">Open for projects</span>
      <span className="text-hairline-strong" aria-hidden>
        /
      </span>
      <span>{profile.location}</span>
      {/* Clock pair is decoration: dropped on narrow screens as one unit (never
 just one city), and aria-hidden because a ticking time read aloud is noise. */}
      <span className="hidden text-hairline-strong sm:inline" aria-hidden>
        /
      </span>
      <span
        className="tabular hidden text-[0.6875rem] tracking-normal sm:inline"
        aria-hidden
      >
        {CLOCK_ZONES.map((z, i) => `${times?.[i] ?? "--:--"} ${z.label}`).join(
          "  ",
        )}
      </span>
    </div>
  );
}
