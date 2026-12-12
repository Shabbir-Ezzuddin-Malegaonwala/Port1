"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/ui/BrandIcons";
import { StatusChip } from "@/components/ui/StatusChip";
import { profile } from "@/content/profile";

/**
 * Client-only: @react-three/fiber's Canvas relies on browser-only APIs
 * (ResizeObserver, WebGL context) and has no SSR story, so it's loaded
 * after mount rather than attempted on the server.
 */
const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  { ssr: false },
);

/** Mirrors globals.css's --ease-reveal cubic-bezier(0.22, 1, 0.36, 1). */
const EASE_REVEAL = [0.22, 1, 0.36, 1] as const;

const MotionLink = motion.create(Link);
const TAP_SCALE = { whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 } };

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -30],
  );

  /**
   * `hidden`/`visible` always render the same opacity/y values regardless of
   * `useReducedMotion()` — that hook resolves differently between the server
   * (always `null`) and the client's first paint (the real OS preference),
   * so branching these variants on it reintroduces the hydration mismatch
   * that PageTransition/Reveal/AnimatedMetric were fixed for (see their
   * comments). The root `MotionConfig reducedMotion="user"` in layout.tsx
   * still suppresses the `y` transform transition for reduced-motion users,
   * and the `motion-reveal` class is the CSS backstop that forces the final
   * opacity/transform so there's no flash of the hidden state either way.
   */
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: EASE_REVEAL },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto max-w-6xl px-6 pb-20 pt-32 sm:px-10 md:pb-28 md:pt-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-40"
      >
        <HeroScene />
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="relative z-10"
      >
        {/* Telemetry register above the hero. */}
        <motion.div
          variants={item}
          className="motion-reveal mb-10 flex items-center gap-4 border-b border-hairline pb-4"
        >
          <span className="hud text-gold">{profile.initials}</span>
          <span className="hud hidden sm:inline">
            {`Ref // AI-ENG · ${profile.location}`}
          </span>
          <span className="rule flex-1" aria-hidden />
          <span className="hud">01 / Index</span>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <motion.div variants={item} className="motion-reveal">
              <StatusChip />
            </motion.div>

            <motion.h1
              variants={item}
              className="motion-reveal display mt-8 text-[clamp(2.75rem,6.6vw,5.25rem)]"
            >
              <span className="block">AI systems that</span>
              <span className="block">
                run the <span className="accent">work.</span>
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="motion-reveal mt-8 max-w-xl text-pretty leading-relaxed text-muted text-justify hyphens-auto"
            >
              AI agents, automation platforms and digital products that take
              repetitive work off people&apos;s desks and turn it into outcomes.
              Built to run in the real world.
            </motion.p>

            <motion.div
              variants={item}
              className="motion-reveal mt-10 flex flex-wrap items-center gap-3"
            >
              <MotionLink
                href="/work"
                className="btn-primary group"
                {...TAP_SCALE}
              >
                View the work
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </MotionLink>

              <motion.a
                href={profile.ctaHref}
                className="btn-ghost"
                {...TAP_SCALE}
              >
                {profile.ctaLabel}
              </motion.a>

              <div className="ml-1 flex items-center gap-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="grid size-10 place-items-center text-muted transition-colors hover:text-gold"
                >
                  <GithubIcon className="size-4.5" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="grid size-10 place-items-center text-muted transition-colors hover:text-gold"
                >
                  <LinkedinIcon className="size-4.5" />
                </a>
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="grid size-10 place-items-center text-muted transition-colors hover:text-gold"
                >
                  <InstagramIcon className="size-4.5" />
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div variants={item} className="motion-reveal relative">
            <div className="panel relative overflow-hidden p-3">
              <motion.div
                style={{ y: portraitY }}
                className="relative aspect-video overflow-hidden rounded-[calc(var(--radius-card)-12px)]"
              >
                <Image
                  src="/hero-portrait-v2.webp"
                  alt={`${profile.fullName}, ${profile.role}`}
                  width={900}
                  height={506}
                  priority
                  sizes="(max-width: 1024px) 92vw, 540px"
                  className="h-full w-full scale-110 object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-canvas/55 via-transparent to-transparent"
                  aria-hidden
                />
              </motion.div>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="hud">{profile.fullName}</span>
              <span className="hud text-gold">Frame 01</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="relative z-10 mt-20 flex items-center gap-4">
        <ArrowDown className="size-3.5 text-gold" aria-hidden />
        <span className="hud">Scroll</span>
        <span className="rule-fade flex-1" aria-hidden />
      </div>
    </section>
  );
}
