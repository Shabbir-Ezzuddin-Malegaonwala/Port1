import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Station } from "@/components/studio/Station";
import { Reveal } from "@/components/ui/Reveal";
import { education, experience } from "@/content/career";

export function Experience() {
  return (
    <Station name="experience">
      <SectionHeader
        index="04"
        label="Experience"
        title="Where the work"
        accent="made an impact"
      />

      {experience.map((job) => (
        <Reveal
          key={job.company}
          className="relative border-l border-hairline pl-6 sm:pl-8"
        >
          <span
            className="absolute -left-1 top-1.5 size-2 rounded-full bg-gold"
            aria-hidden
          />

          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="text-2xl font-semibold tracking-[-0.03em]">
              {job.href ? (
                <a
                  href={job.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 transition-colors hover:text-gold"
                >
                  {job.company}
                  <ArrowUpRight className="size-3.5 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                job.company
              )}
            </h3>
            <span className="hud">{job.period}</span>
          </div>

          <p className="mt-1.5 text-gold">{job.role}</p>
          <p className="hud mt-1">{job.location}</p>
          <p className="mt-5 max-w-2xl text-pretty text-muted">{job.summary}</p>

          <ul className="mt-7 space-y-4">
            {job.highlights.map((h, i) => (
              <li key={h} className="flex gap-4">
                <span className="hud mt-1 shrink-0 text-gold/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="max-w-2xl text-pretty leading-relaxed text-ink/85">
                  {h}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}

      <div className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-hairline">
        {education.map((e, i) => (
          <Reveal
            key={e.degree}
            delay={i * 0.08}
            className="bg-elevated/90 p-6 sm:p-7"
          >
            <span className="hud">{e.period}</span>
            <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.02em]">
              {e.degree}
            </h3>
            <a
              href={e.href}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-block text-gold transition-opacity hover:opacity-75"
            >
              {e.school}
            </a>
            <p className="mt-4 leading-relaxed text-muted">{e.detail}</p>
          </Reveal>
        ))}
      </div>
    </Station>
  );
}
