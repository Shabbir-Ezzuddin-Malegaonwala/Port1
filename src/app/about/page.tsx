import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageBody, PageHero } from "@/components/studio/PageHero";
import { LogoPlate } from "@/components/ui/LogoPlate";
import { Reveal } from "@/components/ui/Reveal";
import { TapScale } from "@/components/ui/TapScale";
import { profile } from "@/content/profile";
import { achievements, education, languages } from "@/content/career";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, profilePageSchema } from "@/lib/schema";
import { resolveImage } from "@/lib/assets";

const portrait = resolveImage("about-portrait");

export const metadata = pageMetadata({
  title: `About ${profile.alternateName[0]}`,
  description:
    "About Shabbir Ezzuddin, an AI Engineer and Forward Deployed Engineer in Dubai: background, education and how he turns business requirements into working AI.",
  path: "/about",
});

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
    <>
      <JsonLd data={profilePageSchema("/about", `About ${profile.fullName}`)} />
      <JsonLd
        data={breadcrumbSchema([
          ["Home", ""],
          ["About", "/about"],
        ])}
      />
      <PageHero station="proof">
        <header>
          <div className="flex items-center gap-4">
            <span className="hud text-gold">About</span>
            <span className="rule-fade flex-1" aria-hidden />
            <span className="hud">{profile.location}</span>
          </div>

          <h1 className="display mt-7 text-balance text-[clamp(2.5rem,4.2vw,4.25rem)]">
            I build AI that moves
            <span className="accent"> the business forward.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
            I&apos;m {profile.alternateName[0]}, known professionally as{" "}
            {profile.fullName}: an AI Engineer and Forward Deployed Engineer
            based in Dubai.
          </p>
        </header>
      </PageHero>

      <PageBody>
        <div className="grid gap-12 md:grid-cols-[1.25fr_0.75fr] md:items-center md:gap-16">
          <Reveal className="max-w-2xl space-y-6">
            {profile.bio.map((para) => (
              <p
                key={para.slice(0, 32)}
                className="text-pretty text-lg leading-relaxed text-ink/85"
              >
                {para}
              </p>
            ))}
          </Reveal>

          <Reveal
            delay={0.1}
            className="space-y-5 md:w-full md:max-w-[340px] md:justify-self-end"
          >
            <div className="panel overflow-hidden">
              <Image
                src={portrait.src}
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
                sizes="(max-width: 768px) 280px, 340px"
                className="mx-auto h-auto w-full max-w-[280px] object-cover md:max-w-none"
              />
            </div>
            <p className="hud">{profile.location}</p>
          </Reveal>
        </div>

        <section className="mt-24">
          <div className="flex items-center gap-4">
            <h2 className="hud text-gold">How I work</h2>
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
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
                  {p.body}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-24">
          <div className="flex items-center gap-4">
            <h2 className="hud text-gold">Beyond the code</h2>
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

            <div className="max-w-2xl">
              <p className="text-pretty text-lg leading-relaxed text-ink/85">
                I have hosted annual college programmes, competed in the Smart
                India Hackathon, and spent years translating technical systems
                for people who do not read code. Making complex work legible to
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
            <h2 className="hud text-gold">Education</h2>
            <span className="rule-fade flex-1" aria-hidden />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {education.map((e, i) => (
              <Reveal
                key={e.degree}
                delay={i * 0.06}
                className="panel flex flex-col gap-6 bg-elevated/60 p-7"
              >
                {e.logo && <LogoPlate src={e.logo} className="h-36" />}
                <div>
                  <span className="hud">{e.period}</span>
                  <h3 className="mt-2 text-xl font-semibold leading-snug tracking-[-0.02em]">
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
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <h3 className="hud">Languages</h3>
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
      </PageBody>
    </>
  );
}
