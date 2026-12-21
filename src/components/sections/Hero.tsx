"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Station } from "@/components/studio/Station";
import { StatusChip } from "@/components/ui/StatusChip";
import { profile } from "@/content/profile";
import { isCovered, useOpeningPhase } from "@/lib/opening";

/** Mirrors globals.css's --ease-reveal cubic-bezier(0.22, 1, 0.36, 1). */
const EASE_REVEAL = [0.22, 1, 0.36, 1] as const;

const MotionLink = motion.create(Link);
const TAP_SCALE = { whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 } };

export function Hero() {
  // Held back until the opening lands, so the copy arrives with the desk.
  const covered = isCovered(useOpeningPhase());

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
    <Station name="desk" lead>
      <motion.div
        initial="hidden"
        animate={covered ? "hidden" : "visible"}
        variants={container}
      >
        {/* Telemetry register above the hero. */}
        <motion.div
          variants={item}
          className="motion-reveal mb-5 flex items-center gap-3 whitespace-nowrap border-b min-[1024px]:mb-7 border-hairline pb-4"
        >
          <span className="hud text-gold">{profile.fullName}</span>
          <span className="hud">Dubai, UAE</span>
          <span className="rule flex-1" aria-hidden />
          <span className="hud hidden sm:inline">01 / Index</span>
        </motion.div>

        <motion.p
          variants={item}
          className="motion-reveal text-[1.0625rem] font-semibold tracking-[-0.01em] min-[1024px]:text-lg"
        >
          {profile.role}
        </motion.p>

        <motion.h1
          variants={item}
          className="motion-reveal display mt-3 text-balance text-[clamp(2.5rem,3.7vw,4rem)] min-[1024px]:mt-4"
        >
          Turning complex business challenges into{" "}
          <span className="accent">intelligent software.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="motion-reveal mt-4 text-pretty text-[1.0625rem] leading-relaxed text-muted min-[1024px]:mt-6"
        >
          {profile.pitch}
        </motion.p>

        <motion.div variants={item} className="motion-reveal mt-5">
          <StatusChip />
        </motion.div>

        <motion.div
          variants={item}
          className="motion-reveal mt-6 flex flex-wrap items-center gap-3 min-[1024px]:mt-7"
        >
          <MotionLink href="/work" className="btn-primary group" {...TAP_SCALE}>
            Explore my work
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </MotionLink>

          <motion.a
            href={profile.resume}
            download="Shabbir-Ezzuddin-CV.pdf"
            className="btn-ghost group"
            {...TAP_SCALE}
          >
            Download CV
            <Download className="size-3.5" aria-hidden />
          </motion.a>

          <div className="ml-1 flex items-center gap-1">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid size-11 place-items-center text-muted transition-colors hover:text-gold"
            >
              <GithubIcon className="size-4.5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid size-11 place-items-center text-muted transition-colors hover:text-gold"
            >
              <LinkedinIcon className="size-4.5" />
            </a>
          </div>
        </motion.div>
      </motion.div>

      <div className="mt-10 flex items-center gap-4">
        <ArrowDown className="size-3.5 text-gold" aria-hidden />
        <span className="hud">Scroll</span>
        <span className="rule-fade flex-1" aria-hidden />
      </div>
    </Station>
  );
}
