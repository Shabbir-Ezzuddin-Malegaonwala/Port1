"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Phone } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
} from "@/components/ui/BrandIcons";
import { Station } from "@/components/studio/Station";
import { StatusChip } from "@/components/ui/StatusChip";
import { profile } from "@/content/profile";

const MotionLink = motion.create(Link);
const TAP_SCALE = { whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 } };

export function Hero() {
  return (
    <Station name="desk" lead>
      {/* Readable from the first paint: a CSS entrance, no wait for scripts or the opening. */}
      <div className="hero-rise">
        {/* Telemetry register above the hero. */}
        <div className="mb-5 flex items-center gap-3 whitespace-nowrap border-b min-[1024px]:mb-7 border-hairline pb-4">
          <span className="hud text-gold">Portfolio</span>
          <span className="hud">Dubai, UAE</span>
          <span className="rule flex-1" aria-hidden />
          <span className="hud hidden sm:inline">01 / Index</span>
        </div>

        {/* The role line belongs to the heading, so search reads who this is. */}
        <h1>
          <span className="block text-[1.0625rem] font-semibold tracking-[-0.01em] min-[1024px]:text-lg">
            {profile.fullName} · {profile.role}
          </span>
          <span className="display mt-3 block text-balance text-[clamp(2.5rem,3.7vw,4rem)] min-[1024px]:mt-4">
            Turning complex business challenges into{" "}
            <span className="accent">intelligent software.</span>
          </span>
        </h1>

        <p className="mt-4 text-pretty text-[1.0625rem] leading-relaxed text-muted min-[1024px]:mt-6">
          {profile.pitch}
        </p>

        <div className="mt-5">
          <StatusChip />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 min-[1024px]:mt-7">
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
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="grid size-11 place-items-center text-muted transition-colors hover:text-gold"
            >
              <WhatsappIcon className="size-4.5" />
            </a>
            <a
              href={profile.phoneHref}
              aria-label={`Call ${profile.phone}`}
              className="grid size-11 place-items-center text-muted transition-colors hover:text-gold"
            >
              <Phone className="size-4.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 flex items-center gap-4">
        <ArrowDown className="size-3.5 text-gold" aria-hidden />
        <span className="hud">Scroll</span>
        <span className="rule-fade flex-1" aria-hidden />
      </div>
    </Station>
  );
}
