"use client";

import { useEffect, useRef } from "react";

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

/** Share of the scroll after which the last frame gives way to the live scene. */
const FADE_FROM = 0.9;
/** How far right of centre the live scene's desk sits (see createStudio's `shift`). */
const DESK_SHIFT = 0.19;
/** Downloads running at once, so the 3D scene's own files are not starved. */
const PARALLEL = 6;

const frameUrl = (set: FrameSet, i: number) =>
  `${set.path}/${String(i + 1).padStart(3, "0")}.webp`;

/** Every 16th frame first, then the gaps, so an early scroll already moves. */
function loadOrder(count: number): number[] {
  const order = new Set([0, count - 1]);
  for (let step = 16; step >= 1; step /= 2)
    for (let i = 0; i < count; i += step) order.add(i);
  return [...order];
}

/**
 * Flies from outside the tower to the desk as the page scrolls. It overlaps the
 * hero by one screen, so the hero is already in place when the flight fades out.
 */
export function Intro() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!wrapper || !canvas || !context) return;
    // The stylesheet hides the flight for reduced motion: download nothing.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const query = window.matchMedia(WIDE_QUERY);
    let set: FrameSet = SETS.wide;
    let images: (HTMLImageElement | undefined)[] = [];
    let generation = 0;
    let shown = -1;
    let raf = 0;

    const nearestLoaded = (index: number) => {
      for (let gap = 0; gap < set.count; gap++) {
        if (images[index - gap]) return images[index - gap];
        if (images[index + gap]) return images[index + gap];
      }
      return undefined;
    };

    const progress = () => {
      const { top, height } = wrapper.getBoundingClientRect();
      const travel = Math.max(1, height - window.innerHeight);
      return Math.max(0, Math.min(1, -top / travel));
    };

    const draw = () => {
      const image = nearestLoaded(
        Math.round(Math.min(1, shown / FADE_FROM) * (set.count - 1)),
      );
      if (!image) return;
      const { width, height } = canvas;
      const scale = Math.max(width / set.width, height / set.height);
      const w = set.width * scale;
      const h = set.height * scale;
      // Screens narrower than the frames crop them: meet the live desk anyway.
      const turn = set === SETS.wide ? Math.min(1, shown / FADE_FROM) ** 4 : 0;
      const x = (width - w) * (0.5 + DESK_SHIFT * turn);
      context.drawImage(image, x, (height - h) / 2, w, h);
      const fade = Math.max(0, (shown - FADE_FROM) / (1 - FADE_FROM));
      canvas.style.opacity = String(1 - fade);
    };

    /** Eases towards the scroll position, so coarse wheels and swipes glide. */
    const tick = () => {
      const target = progress();
      const next = shown < 0 ? target : shown + (target - shown) * 0.22;
      shown = Math.abs(target - next) < 0.0005 ? target : next;
      draw();
      raf = shown === target ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      raf ||= requestAnimationFrame(tick);
    };

    const load = () => {
      set = query.matches ? SETS.wide : SETS.tall;
      images = [];
      const mine = ++generation;
      const queue = loadOrder(set.count);
      const next = () => {
        const index = queue.shift();
        if (index === undefined || mine !== generation) return;
        const image = new Image();
        image.onload = () => {
          if (mine !== generation) return;
          images[index] = image;
          wake();
          next();
        };
        image.onerror = next;
        image.src = frameUrl(set, index);
      };
      for (let i = 0; i < PARALLEL; i++) next();
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      context.imageSmoothingQuality = "high";
      wake();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    query.addEventListener("change", load);
    window.addEventListener("scroll", wake, { passive: true });
    load();

    return () => {
      generation++;
      cancelAnimationFrame(raf);
      observer.disconnect();
      query.removeEventListener("change", load);
      window.removeEventListener("scroll", wake);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      data-intro
      aria-hidden
      className="pointer-events-none relative z-10 -mb-[100svh] h-[420svh] motion-reduce:hidden"
    >
      <canvas
        ref={canvasRef}
        className="sticky top-0 block h-svh w-full bg-canvas"
      />
    </div>
  );
}
