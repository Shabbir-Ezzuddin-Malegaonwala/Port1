import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { STATIONS } from "./createStudio";

type Props = {
  /** Where in the room the camera stands on this page. */
  station: (typeof STATIONS)[number];
  /** Slug of the case study on the wall screen, at the "work" station. */
  project?: string;
  /** Extra classes for the copy column. */
  className?: string;
  children: ReactNode;
};

/**
 * The top of every inner page: its copy beside the 3D room, which holds one
 * station. StudioCanvas reads the data attributes. Follow it with a PageBody.
 */
export function PageHero({ station, project, className, children }: Props) {
  return (
    <div
      data-page-hero={station}
      data-page-project={project}
      className="mx-auto max-w-[1400px] pt-[36svh] min-[1024px]:flex min-[1024px]:min-h-[92svh] min-[1024px]:flex-col min-[1024px]:justify-center min-[1024px]:px-10 min-[1024px]:pb-20 min-[1024px]:pt-32"
    >
      <div
        className={cn(
          "station-copy station-copy-lead station-copy-flush [--panel:var(--canvas)]! px-6 pb-14 pt-8 sm:max-[1024px]:px-10 min-[1024px]:w-[min(560px,42vw)] min-[1024px]:p-0",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

/** Everything below the hero, on a solid ground that covers the room. */
export function PageBody({ children }: { children: ReactNode }) {
  return (
    <div className="relative bg-canvas before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:hidden before:h-40 before:bg-linear-to-b before:from-transparent before:to-canvas min-[1024px]:before:block">
      <div className="shell relative pb-24 pt-4">{children}</div>
    </div>
  );
}
