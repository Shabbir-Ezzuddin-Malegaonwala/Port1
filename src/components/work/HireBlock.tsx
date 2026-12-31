import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { TapScale } from "@/components/ui/TapScale";
import { profile } from "@/content/profile";

const external = [
  { href: profile.github, label: "GitHub", Icon: GithubIcon },
  { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
];

/**
 * Closing call to action on inner pages: who he is, where he is, and every way
 * a recruiter or client can reach him. `lead` adds one sentence of page context.
 */
export function HireBlock({ lead }: { lead?: string }) {
  return (
    <section aria-labelledby="hire" className="mt-20">
      <Reveal className="panel p-7 sm:p-10">
        <p className="hud text-gold">
          Based in {profile.location}
          {profile.available && " · Available immediately"}
        </p>
        <h2
          id="hire"
          className="display mt-4 text-balance text-[clamp(1.75rem,3vw,2.5rem)]"
        >
          Hiring an AI engineer?
          <span className="accent"> Let&apos;s talk.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-ink/85">
          {lead && `${lead} `}I&apos;m {profile.fullName}, {profile.role}.
          {profile.available && ` ${profile.availabilityLine}.`}
        </p>

        <ul className="mt-8 flex flex-wrap items-center gap-3">
          <li>
            <TapScale className="inline-block">
              <Link href="/contact" className="btn-primary group">
                Contact me
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </TapScale>
          </li>
          <li>
            <TapScale className="inline-block">
              <Link href="/resume" className="btn-ghost">
                View CV
              </Link>
            </TapScale>
          </li>
          {external.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
                aria-label={`${label} profile (opens in a new tab)`}
              >
                <Icon className="size-4" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
