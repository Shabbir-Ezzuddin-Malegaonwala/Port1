"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  isCovered,
  onOpeningPhase,
  openingPhase,
  openingPlays,
  reportReady,
  setOpeningPhase,
  useOpeningPhase,
} from "@/lib/opening";

/**
 * The opening flight, as pictures: wide frames end on the desk shot the live
 * scene opens with, the phones' upright set stops straight in front of the desk.
 */
const SETS = {
  wide: { path: "/intro/wide", count: 113, width: 1280, height: 720 },
  tall: { path: "/intro/tall", count: 65, width: 540, height: 720 },
} as const;
type FrameSet = (typeof SETS)[keyof typeof SETS];

const WIDE_QUERY = "(min-aspect-ratio: 1/1)";

const FLIGHT_MS = 4800;
/** The first picture comes into focus while the loader fades. */
const FOCUS_MS = 1300;
const FOCUS_BLUR = 24;
/** Last frame into the live scene. */
const LANDING_MS = 900;
/** Scrolling, tapping or a key hurries the flight instead of fighting it. */
const HURRY = 4;
/** How far right of centre the live scene's desk sits (see createStudio's `shift`). */
const DESK_SHIFT = 0.19;
/** Downloads running at once, so the 3D scene's own files are not starved. */
const PARALLEL = 6;

const HURRY_KEYS = new Set([
  " ",
  "Enter",
  "Escape",
  "Tab",
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Home",
  "End",
]);

const frameUrl = (set: FrameSet, i: number) =>
  `${set.path}/${String(i + 1).padStart(3, "0")}.webp`;

const easeInOut = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;

/** Every 16th frame first, then the gaps: half the set already plays well. */
function loadOrder(count: number): number[] {
  const order = new Set([0, count - 1]);
  for (let step = 16; step >= 1; step /= 2)
    for (let i = 0; i < count; i += step) order.add(i);
  return [...order];
}

/**
 * Flies from outside the tower to the desk by itself once the loader is done.
 * Rendered by the root layout: it has to cover the navbar too.
 */
export function Intro() {
  const phase = useOpeningPhase();
  return usePathname() === "/" && phase !== "done" ? <Flight /> : null;
}

function Flight() {
  const coverRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cover = coverRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!cover || !canvas || !context || !openingPlays()) {
      setOpeningPhase("done");
      return;
    }
    // The script is alive, so the stylesheet's way out is not needed.
    cover.style.animation = "none";
    window.scrollTo(0, 0);

    const query = window.matchMedia(WIDE_QUERY);
    let set: FrameSet = SETS.wide;
    let images: (HTMLImageElement | undefined)[] = [];
    let generation = 0;
    let raf = 0;
    let last = 0;
    let elapsed = 0;
    let rate = 1;

    const nearestLoaded = (index: number) => {
      for (let gap = 0; gap < set.count; gap++) {
        if (images[index - gap]) return images[index - gap];
        if (images[index + gap]) return images[index + gap];
      }
      return undefined;
    };

    const draw = () => {
      const flown = easeInOut(Math.min(1, elapsed / FLIGHT_MS));
      const position = flown * (set.count - 1);
      const index = Math.floor(position);
      const image = nearestLoaded(index);
      if (!image) return;
      const { width, height } = canvas;
      const scale = Math.max(width / set.width, height / set.height);
      const w = set.width * scale;
      const h = set.height * scale;
      // Screens narrower than the frames crop them: meet the live desk anyway.
      const turn = set === SETS.wide ? flown ** 4 : 0;
      const x = (width - w) * (0.5 + DESK_SHIFT * turn);
      const y = (height - h) / 2;
      context.globalAlpha = 1;
      context.drawImage(image, x, y, w, h);
      // Blending into the next frame keeps the slow start and end from stepping.
      const next = images[index + 1];
      if (!next) return;
      context.globalAlpha = position - index;
      context.drawImage(next, x, y, w, h);
    };

    const tick = (now: number) => {
      // Capped, so a hitch or a hidden tab pauses the flight, never skips it.
      elapsed += Math.min(50, now - last) * rate;
      last = now;
      draw();

      const haze = Math.max(0, 1 - elapsed / FOCUS_MS) ** 2;
      canvas.style.filter = haze ? `blur(${haze * FOCUS_BLUR}px)` : "";
      canvas.style.transform = haze ? `scale(${1 + haze * 0.08})` : "";

      if (elapsed >= FLIGHT_MS) {
        rate = 1;
        setOpeningPhase("landing");
        const landed = (elapsed - FLIGHT_MS) / LANDING_MS;
        cover.style.opacity = String(1 - easeInOut(Math.min(1, landed)));
        if (landed >= 1) {
          setOpeningPhase("done");
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const onPhase = () => {
      if (openingPhase() !== "flying" || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const load = () => {
      set = query.matches ? SETS.wide : SETS.tall;
      images = [];
      const mine = ++generation;
      const queue = loadOrder(set.count);
      const enough = Math.ceil(set.count / 2);
      let loaded = 0;
      const next = () => {
        const index = queue.shift();
        if (index === undefined || mine !== generation) return;
        const image = new Image();
        image.src = frameUrl(set, index);
        // Decoded ahead, so drawing a frame for the first time never stalls.
        image
          .decode()
          .then(() => {
            if (mine !== generation) return;
            images[index] = image;
            reportReady("frames", ++loaded / enough);
          })
          .catch(() => {})
          .finally(next);
      };
      for (let i = 0; i < PARALLEL; i++) next();
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      context.imageSmoothingQuality = "high";
      draw();
    };

    const hurry = () => {
      if (openingPhase() === "flying") rate = HURRY;
    };
    /** The page must not scroll away underneath the cover. */
    const hold = (event: Event) => {
      if (!isCovered(openingPhase())) return;
      if (event instanceof KeyboardEvent) {
        const shortcut = event.ctrlKey || event.metaKey || event.altKey;
        if (shortcut || !HURRY_KEYS.has(event.key)) return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      hurry();
    };

    const observer = new ResizeObserver(resize);
    const listeners = new AbortController();
    const { signal } = listeners;
    const held = { capture: true, passive: false, signal };
    observer.observe(canvas);
    query.addEventListener("change", load, { signal });
    window.addEventListener("wheel", hold, held);
    window.addEventListener("touchmove", hold, held);
    window.addEventListener("keydown", hold, held);
    window.addEventListener("pointerdown", hurry, { signal });
    const unsubscribe = onOpeningPhase(onPhase);
    load();
    onPhase();

    return () => {
      generation++;
      cancelAnimationFrame(raf);
      observer.disconnect();
      listeners.abort();
      unsubscribe();
      // Left mid-flight (browser Back): the home page must not wait for it.
      if (window.location.pathname !== "/") setOpeningPhase("done");
    };
  }, []);

  return (
    <div
      ref={coverRef}
      data-intro
      aria-hidden
      className="pointer-events-none fixed inset-0 z-60 overflow-hidden bg-canvas motion-reduce:hidden"
    >
      <canvas ref={canvasRef} className="block size-full" />
    </div>
  );
}
