import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TapScale } from "@/components/ui/TapScale";
import { profile } from "@/content/profile";
import { achievements, education, languages } from "@/content/career";

export const metadata: Metadata = {
  title: "About",
  description:
    "My story: AI products, automation and data intelligence that remove repetitive work and deliver measurable outcomes.",
};

const PRINCIPLES = [
  {
    title: "Start with the outcome",
    body: "Every build starts with the result the business needs, not the technology I want to use. That keeps the work pointed at value instead of activity.",
  },
  {
    title: "Adoption is the deliverable",
    body: "A product nobody uses is not finished. I design for the person who will open it every day, not for the demo that makes it look good.",
  },
  {
    title: "Make it clear",
    body: "The best systems explain themselves. I make the interface, the report and the recommendation easy to trust at a glance.",
  },
  {
    title: "Ship, then sharpen",
    body: "A live product teaches faster than a perfect plan. I get value into people's hands, then make it better with real usage.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-32 sm:px-10 md:pt-40">
      <header>
        <div className="flex items-center gap-4">
          <span className="hud text-gold">About</span>
          <span className="rule-fade flex-1" aria-hidden />
          <span className="hud">{profile.location}</span>
        </div>

        <h1 className="mt-7 max-w-3xl text-balance text-[clamp(2.4rem,5.6vw,4rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
          I build AI that moves
          <span className="accent"> the business forward.</span>
        </h1>
      </header>

      <div className="mt-16 grid gap-12 md:grid-cols-[1.25fr_0.75fr] md:items-center md:gap-16">
        <Reveal className="space-y-6">
          {profile.bio.map((para) => (
            <p
              key={para.slice(0, 32)}
              className="text-pretty text-lg leading-relaxed text-ink/85 text-justify hyphens-auto"
            >
              {para}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="space-y-5">
          <div className="panel overflow-hidden">
            <Image
              src="/portrait-about.webp"
              alt={`${profile.firstName} outdoors`}
              width={514}
              height={643}
              sizes="(max-width: 768px) 60vw, 300px"
              className="mx-auto h-auto w-full max-w-[280px] object-cover md:max-w-none"
            />
          </div>
          <p className="hud">{profile.location}</p>
        </Reveal>
      </div>

      <section className="mt-24">
        <div className="flex items-center gap-4">
          <span className="hud text-gold">How I work</span>
          <span className="rule-fade flex-1" aria-hidden />
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-hairline sm:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.06}
              className="bg-elevated/60 p-7"
            >
              <h3 className="text-lg font-semibold tracking-[-0.02em]">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {p.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <div className="flex items-center gap-4">
          <span className="hud text-gold">Beyond the code</span>
          <span className="rule-fade flex-1" aria-hidden />
        </div>

        <Reveal className="mt-10 grid items-center gap-10 md:grid-cols-[160px_1fr]">
          <div className="panel overflow-hidden">
            <Image
              src="/portrait-speaking.webp"
              alt={`${profile.firstName} hosting a college programme`}
              width={480}
              height={480}
              sizes="160px"
              className="h-auto w-full object-cover"
            />
          </div>

          <div>
            <p className="text-pretty text-lg leading-relaxed text-ink/85 text-justify hyphens-auto">
              I have hosted annual college programmes, competed in the Smart
              India Hackathon, and spent years translating technical systems for
              people who do not read code. Making complex work legible to
              decision-makers is part of the job, and I treat it that way.
            </p>
            <ul className="mt-7 space-y-3">
              {achievements.map((a) => (
                <li key={a.title} className="flex gap-3 text-sm text-muted">
                  <span
                    className="mt-2 size-1 shrink-0 rounded-full bg-gold"
                    aria-hidden
                  />
                  <span>
                    <span className="text-ink/85">{a.title}.</span> {a.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="mt-24">
        <div className="flex items-center gap-4">
          <span className="hud text-gold">Education</span>
          <span className="rule-fade flex-1" aria-hidden />
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-hairline md:grid-cols-2">
          {education.map((e, i) => (
            <Reveal
              key={e.degree}
              delay={i * 0.06}
              className="bg-elevated/60 p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="hud">{e.period}</span>
                {e.logo && (
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white p-1.5">
                    <Image
                      src={e.logo}
                      alt=""
                      width={32}
                      height={32}
                      className="h-full w-full object-contain"
                    />
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.02em]">
                {e.degree}
              </h3>
              <a
                href={e.href}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block text-sm text-gold transition-opacity hover:opacity-75"
              >
                {e.school}
              </a>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {e.detail}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <p className="hud">Languages</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {languages.map((l) => (
              <li
                key={l}
                className="rounded-full border border-hairline bg-elevated/60 px-3 py-1.5 text-sm text-ink/80"
              >
                {l}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Reveal className="mt-20 flex flex-wrap gap-3 border-t border-hairline pt-10">
        <TapScale className="inline-block">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-canvas"
          >
            See the work
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </TapScale>
        <TapScale className="inline-block">
          <a
            href={profile.ctaHref}
            className="panel inline-flex items-center gap-2 bg-elevated px-6 py-3 text-sm font-medium transition-colors hover:bg-overlay"
          >
            {profile.ctaLabel}
          </a>
        </TapScale>
        <TapScale className="inline-block">
          <Link
            href="/resume"
            className="panel inline-flex items-center gap-2 bg-elevated px-6 py-3 text-sm font-medium transition-colors hover:bg-overlay"
          >
            View resume
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </TapScale>
      </Reveal>
    </div>
  );
}
