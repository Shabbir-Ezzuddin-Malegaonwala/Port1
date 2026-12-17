"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { coverImageClassName, coverImagePath } from "@/lib/cover";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/lib/types";

/** .tilt (CSS) owns the 3D hover depth; whileTap only adds a press-down
 * micro-interaction that CSS can't do cleanly on click. */
const MotionLink = motion.create(Link);

/** Grid span is owned by the parent; the card only fills what it is given. */
export function WorkCard({ study }: { study: CaseStudy }) {
  return (
    <MotionLink
      href={`/work/${study.slug}`}
      whileTap={{ scale: 0.98 }}
      className="panel tilt group relative flex h-full flex-col bg-elevated/60 p-7 transition-all duration-500 hover:bg-elevated md:p-9"
    >
      {study.screenshot ? (
        <div className="relative mb-7 aspect-[16/10] overflow-hidden rounded-[calc(var(--radius-card)-8px)] border border-hairline">
          <Image
            src={study.screenshot.src}
            alt={study.screenshot.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
        >
          <Image
            src={coverImagePath(study.slug)}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={cn(
              coverImageClassName(study.slug),
              "rounded-[inherit] grayscale contrast-[0.92] brightness-[1.12]",
            )}
          />
          <div className="cover-card-overlay absolute inset-0 rounded-[inherit]" />
        </div>
      )}

      {/* Wraps rather than forcing the card wide: some statuses are long. */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className="hud text-gold">{study.index}</span>
        <span className="rule-fade hidden flex-1 sm:block" aria-hidden />
        <span className="hud">{study.status}</span>
      </div>

      <h2 className="mt-6 text-[clamp(1.35rem,2.4vw,1.85rem)] font-semibold leading-tight tracking-[-0.025em]">
        {study.title}
      </h2>
      <p className="accent mt-1.5 text-lg">{study.kicker}</p>

      <p className="mt-4 max-w-xl flex-1 text-sm leading-relaxed text-muted">
        {study.summary}
      </p>

      <ul className="mt-6 flex flex-wrap gap-1.5">
        {study.stack.slice(0, 5).map((s) => (
          <li
            key={s}
            className="rounded-full border border-hairline px-2.5 py-1 text-[0.6875rem] text-muted"
          >
            {s}
          </li>
        ))}
        {study.stack.length > 5 && (
          <li className="rounded-full border border-hairline px-2.5 py-1 text-[0.6875rem] text-muted">
            +{study.stack.length - 5}
          </li>
        )}
      </ul>

      <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-gold">
        Read the case study
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </MotionLink>
  );
}
