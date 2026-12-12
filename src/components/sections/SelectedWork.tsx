"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { WorkCard } from "@/components/work/WorkCard";
import { Reveal } from "@/components/ui/Reveal";
import { featuredWork } from "@/content/work";
import type { CaseStudy } from "@/lib/types";

/** Spans tile into complete 12-column rows: 7+5, 5+7, 6+6. */
const SPAN: Record<CaseStudy["span"], string> = {
  wide: "md:col-span-7",
  narrow: "md:col-span-5",
  half: "md:col-span-6",
};

/** Mirrors globals.css's --ease-reveal cubic-bezier(0.22, 1, 0.36, 1). */
const EASE_REVEAL = [0.22, 1, 0.36, 1] as const;

export function SelectedWork() {
  /**
   * `hidden`/`visible` always render the same opacity/y values regardless of
   * `useReducedMotion()` — that hook resolves differently between the server
   * (always `null`) and the client's first paint (the real OS preference),
   * so branching these variants on it causes a hydration mismatch, the same
   * one PageTransition/Reveal/AnimatedMetric were fixed for (see their
   * comments). The root `MotionConfig reducedMotion="user"` in layout.tsx
   * still suppresses the `y` transform transition for reduced-motion users,
   * and the `motion-reveal` class is the CSS backstop that forces the final
   * opacity/transform so there's no flash of the hidden state either way.
   */
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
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
    <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 md:py-32">
      <SectionHeader
        index="03"
        label="Selected work"
        title="Selected"
        accent="work that performs"
        lede="Real products, real users, real outcomes. Each case study shows the opportunity, what the product does, and the difference it made."
      />

      <motion.div
        className="grid gap-5 md:grid-cols-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={container}
      >
        {featuredWork.map((study) => (
          <motion.div
            key={study.slug}
            variants={item}
            className={`motion-reveal ${SPAN[study.span]}`}
          >
            <WorkCard study={study} />
          </motion.div>
        ))}
      </motion.div>

      <Reveal delay={0.1}>
        <Link
          href="/work"
          className="group mt-10 inline-flex items-center gap-2 text-sm font-medium text-gold"
        >
          Explore the full body of work
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </Reveal>
    </section>
  );
}
