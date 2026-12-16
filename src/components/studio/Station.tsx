import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { STATIONS } from "./createStudio";

type Props = {
  name: (typeof STATIONS)[number];
  label?: string;
  children: ReactNode;
  /** Full-width content that closes the station, outside the copy column. */
  band?: ReactNode;
  /** Whatever follows is opaque, so the phone panel must not fade out. */
  flush?: boolean;
  /** The first stop: tighter, so headline and action open in the first viewport. */
  lead?: boolean;
};

/**
 * One stop of the fixed 3D scene. Wide screens keep the copy in a left column
 * beside the scene; phones show the scene first, then the copy on a panel.
 * Scroll position against `data-station` drives the camera (see scrollMap.ts).
 */
export function Station({
  name,
  label,
  children,
  band,
  flush = Boolean(band),
  lead = false,
}: Props) {
  return (
    <section data-station={name} aria-label={label}>
      <div
        className={cn(
          "mx-auto max-w-[1400px] min-[1024px]:flex min-[1024px]:min-h-svh min-[1024px]:flex-col min-[1024px]:justify-center min-[1024px]:px-10",
          lead
            ? "pt-[36svh] min-[1024px]:pb-12 min-[1024px]:pt-28"
            : "pt-[40svh] min-[1024px]:py-[22vh]",
        )}
      >
        <div
          className={cn(
            "station-copy px-6 sm:max-[1024px]:px-10 min-[1024px]:w-[min(560px,42vw)] min-[1024px]:p-0",
            lead ? "station-copy-lead pt-8" : "pt-16",
            flush ? "station-copy-flush pb-16" : "pb-24",
          )}
        >
          {children}
        </div>
      </div>
      {band}
    </section>
  );
}
