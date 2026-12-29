"use client";

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";
import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
} from "@/components/ui/BrandIcons";
import { profile } from "@/content/profile";
import { expertise } from "@/content/expertise";
import { caseStudies } from "@/content/work";

/** The lead case studies, linked from every page. */
const STUDIES = caseStudies.slice(0, 5);

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="shell py-16">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <p className="text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-tight tracking-[-0.03em]">
              Let&apos;s build something
              <span className="accent"> that moves the business.</span>
            </p>
            <motion.a
              href={`mailto:${profile.email}`}
              className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-gold"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail className="size-4" />
              {profile.email}
            </motion.a>
            <motion.a
              href={profile.phoneHref}
              className="flex min-h-11 w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-gold"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Phone className="size-4" />
              {profile.phone}
            </motion.a>
          </div>

          <div className="flex flex-wrap gap-x-16 gap-y-10">
            <nav aria-label="Footer">
              <p className="hud">Navigate</p>
              <ul className="mt-2">
                {NAV.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 min-w-11 items-center text-sm text-muted transition-colors hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Case studies">
              <p className="hud">Case studies</p>
              <ul className="mt-2">
                {STUDIES.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/work/${c.slug}`}
                      className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-ink"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Expertise">
              <p className="hud">Expertise</p>
              <ul className="mt-2">
                {expertise.map((e) => (
                  <li key={e.slug}>
                    <Link
                      href={`/expertise/${e.slug}`}
                      className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-ink"
                    >
                      {e.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="hud">Elsewhere</p>
              <ul className="mt-2">
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                  >
                    <GithubIcon className="size-4" />
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                  >
                    <LinkedinIcon className="size-4" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                  >
                    <WhatsappIcon className="size-4" />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={profile.ctaHref}
                    className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-ink"
                  >
                    {profile.ctaLabel}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-hairline pt-6">
          {/* Static HTML can outlive the year it was built in. */}
          <p className="hud" suppressHydrationWarning>
            © {new Date().getFullYear()} {profile.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
