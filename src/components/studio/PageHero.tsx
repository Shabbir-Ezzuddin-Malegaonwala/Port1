import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { STATIONS } from "./createStudio";

type Station = (typeof STATIONS)[number];

/**
 * Phones landing on an inner page see a still of the room instead of loading
 * the 3D scene (StudioCanvas skips it there). Cut from the live scene at 390px.
 */
const STILL_ALT: Partial<Record<Station, string>> = {
  desk: "Shabbir typing at his desk in the illustrated studio, Dubai skyline behind",
  proof:
    "Shabbir at his desk in the illustrated studio overlooking the Dubai skyline",
  contact:
    "Shabbir waving from his desk in the illustrated studio, Dubai skyline behind",
  capabilities:
    "Shabbir presenting AI automation displays in his illustrated studio",
  work: "Shabbir presenting a project on the studio's wall screen",
  education: "Shabbir beside his university plaques in the illustrated studio",
};

type Props = {
  /** Where in the room the camera stands on this page. */
  station: Station;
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
  const stillAlt = STILL_ALT[station];
  return (
    <div
      data-page-hero={station}
      data-page-project={project}
      className="relative mx-auto max-w-[1400px] pt-[36svh] min-[1024px]:flex min-[1024px]:min-h-[92svh] min-[1024px]:flex-col min-[1024px]:justify-center min-[1024px]:px-10 min-[1024px]:pb-20 min-[1024px]:pt-32"
    >
      {stillAlt && (
        <Image
          src={`/stills/${station}.webp`}
          alt={stillAlt}
          width={780}
          height={840}
          sizes="100vw"
          priority
          className="page-still absolute inset-x-0 top-0 -z-1 h-[46svh] w-full object-cover object-top [mask-image:linear-gradient(to_bottom,#000_72%,transparent)] min-[1024px]:hidden"
        />
      )}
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
