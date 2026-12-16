"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { motion } from "framer-motion";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/ui/BrandIcons";
import { profile } from "@/content/profile";

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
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
          </div>

          <div className="flex gap-16">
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
                    href={profile.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                  >
                    <InstagramIcon className="size-4" />
                    Instagram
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
            © {new Date().getFullYear()} {profile.legalName}
          </p>
        </div>
      </div>
    </footer>
  );
}
