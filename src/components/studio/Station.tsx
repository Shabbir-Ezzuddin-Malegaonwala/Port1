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
  /** Replaces the default vertical rhythm of the wide layout. */
  wideSpacing?: string;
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
  wideSpacing = "min-[900px]:py-[22vh]",
}: Props) {
  return (
    <section data-station={name} aria-label={label}>
      <div
        className={cn(
          "mx-auto max-w-[1400px] pt-[54svh] min-[900px]:flex min-[900px]:min-h-svh min-[900px]:flex-col min-[900px]:justify-center min-[900px]:px-10",
          wideSpacing,
        )}
      >
        <div
          className={cn(
            "station-copy px-6 pt-16 sm:max-[900px]:px-10 min-[900px]:w-[min(560px,42vw)] min-[900px]:p-0",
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
