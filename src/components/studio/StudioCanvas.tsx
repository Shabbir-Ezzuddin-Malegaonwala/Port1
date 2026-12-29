"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  isCovered,
  onOpeningPhase,
  openingPhase,
  reportReady,
} from "@/lib/opening";
import type { STATIONS, StudioOptions, StudioState } from "./createStudio";
import { readProjectRun } from "./projectRun";
import { stageFromLayout, type Span } from "./scrollMap";

/** Mirrors globals.css's --ease-reveal cubic-bezier(0.22, 1, 0.36, 1). */
const EASE_REVEAL = "cubic-bezier(0.22, 1, 0.36, 1)";

const canvasAlpha = (percent: number) =>
  `color-mix(in srgb, var(--canvas) ${percent}%, transparent)`;

/** Queried on every read: PageTransition can remount the page's sections. */
function spansOf(attribute: string): Span[] {
  return Array.from(document.querySelectorAll(`[${attribute}]`), (el) =>
    el.getBoundingClientRect(),
  );
}

type Scene = {
  stations: typeof STATIONS;
  projects: StudioOptions["projects"];
};

const pageHero = () => document.querySelector<HTMLElement>("[data-page-hero]");

function readStage(reduced: boolean, scene: Scene): StudioState {
  const hero = pageHero();
  if (hero) {
    const { pageHero: name, pageProject: slug } = hero.dataset;
    return {
      station: Math.max(
        0,
        scene.stations.findIndex((s) => s === name),
      ),
      capability: 0,
      project: Math.max(
        0,
        scene.projects.findIndex((p) => p.slug === slug),
      ),
    };
  }

  const stage = stageFromLayout({
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    stations: spansOf("data-station"),
    capabilities: spansOf("data-capability"),
    projects: readProjectRun(),
  });
  // Reduced motion gets one still per section, never a camera tied to scroll.
  if (reduced) stage.station = Math.round(stage.station);
  return stage;
}

/** Behind the opening flight, or scrolled past on an inner page. */
function outOfSight(): boolean {
  const hero = pageHero();
  return (
    isCovered(openingPhase()) ||
    (hero !== null && hero.getBoundingClientRect().bottom < 0)
  );
}

/**
 * The 3D studio behind every page: scroll moves it on the home page, inner pages
 * hold one station (see PageHero), and changing page flies between them. Rendered by the root layout rather than the page:
 * PageTransition transforms everything inside it, and a transformed ancestor
 * turns `position: fixed` into `absolute`.
 */
export function StudioCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  // Phones on an inner page show PageHero's still; the room loads once they
  // reach the home page (or the screen widens), then stays for the session.
  const [wanted, setWanted] = useState(false);

  useEffect(() => {
    if (wanted) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const check = () => {
      if (wide.matches || pathname === "/") setWanted(true);
    };
    check();
    wide.addEventListener("change", check);
    return () => wide.removeEventListener("change", check);
  }, [pathname, wanted]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    if (!wanted) {
      reportReady("scene", 1);
      return;
    }

    let cancelled = false;
    let teardown: (() => void) | undefined;

    const init = async () => {
      const [{ createStudio, STATIONS: stations }, { stageContent }] =
        await Promise.all([
          import("./createStudio"),
          import("./stageContent"),
          document.fonts.ready,
        ]);
      // Building the room blocks the page for a moment: let the loader show first.
      await new Promise((resolve) =>
        requestAnimationFrame(() => setTimeout(resolve, 50)),
      );
      if (cancelled) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const scene: Scene = { stations, projects: stageContent.projects };
      const state = readStage(reduced, scene);

      // A disposed WebGL context cannot be reused, so every mount gets its own
      // canvas element.
      const canvas = document.createElement("canvas");
      canvas.className = "block size-full";
      const studio = createStudio({
        canvas,
        state,
        reduced,
        fontFamily: getComputedStyle(document.body).fontFamily,
        ...stageContent,
      });

      const rest = () => studio.sleep(outOfSight());
      rest();
      const unsubscribe = onOpeningPhase(rest);

      let frame = 0;
      const sync = () => {
        frame = 0;
        const next = readStage(reduced, scene);
        const changed =
          next.station !== state.station ||
          next.capability !== state.capability ||
          next.project !== state.project;
        Object.assign(state, next);
        rest();
        if (reduced && changed) studio.still();
      };
      const schedule = () => {
        frame ||= requestAnimationFrame(sync);
      };
      const layoutObserver = new ResizeObserver(schedule);

      // Captured, because the phones' sideways swipe scrolls its own element.
      window.addEventListener("scroll", schedule, {
        passive: true,
        capture: true,
      });
      window.addEventListener("resize", schedule, { passive: true });
      layoutObserver.observe(document.body);

      teardown = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule, { capture: true });
        window.removeEventListener("resize", schedule);
        layoutObserver.disconnect();
        unsubscribe();
        studio.dispose();
        // Browsers cap live contexts; don't wait for garbage collection.
        canvas
          .getContext("webgl2")
          ?.getExtension("WEBGL_lose_context")
          ?.loseContext();
        canvas.remove();
        delete document.documentElement.dataset.scene;
      };

      mount.append(canvas);
      // Hides PageHero's phone still once the live room is behind it.
      document.documentElement.dataset.scene = "live";
      canvas.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: reduced ? 0 : 1200,
        easing: EASE_REVEAL,
      });
    };

    init()
      .catch((error: unknown) => {
        console.warn("Studio scene unavailable, showing the backdrop", error);
      })
      .finally(() => reportReady("scene", 1));

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, [wanted]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background:
          "radial-gradient(ellipse at 74% 40%, var(--overlay), var(--canvas) 68%)",
      }}
    >
      <div ref={mountRef} className="absolute inset-0" />
      {/* Keeps the copy column legible over the scene on wide screens. */}
      <div
        className="absolute inset-0 hidden min-[1024px]:block"
        style={{
          background: `linear-gradient(90deg, ${canvasAlpha(95)} 0%, ${canvasAlpha(88)} 32%, ${canvasAlpha(45)} 44%, transparent 58%)`,
        }}
      />
    </div>
  );
}
