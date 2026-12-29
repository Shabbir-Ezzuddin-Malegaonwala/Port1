import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Station } from "@/components/studio/Station";
import { LogoPlate } from "@/components/ui/LogoPlate";
import { Reveal } from "@/components/ui/Reveal";
import { education } from "@/content/career";

export function Education() {
  return (
    <Station name="education">
      <SectionHeader index="05" title="Education" />

      <ul className="space-y-8">
        {education.map((e, i) => (
          <Reveal
            key={e.degree}
            as="li"
            delay={i * 0.08}
            className="panel bg-elevated/90 p-6 sm:p-8"
          >
            {e.logo && (
              <LogoPlate
                src={e.logo}
                alt={`${e.school} logo`}
                className="h-40"
              />
            )}

            <p className="hud mt-7">{e.period}</p>
            <h3 className="display mt-3 text-balance text-[clamp(1.5rem,2.4vw,2.125rem)] leading-[1.1]">
              {e.degree}
            </h3>
            <a
              href={e.href}
              target="_blank"
              rel="noreferrer"
              className="group mt-3 inline-flex items-center gap-1.5 text-lg text-gold transition-colors hover:text-gold-bright"
            >
              {e.school}
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>

            <ul className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-6">
              {e.detail.split(" · ").map((subject) => (
                <li
                  key={subject}
                  className="rounded-full border border-hairline bg-canvas/60 px-3 py-1.5 text-sm text-ink/85"
                >
                  {subject}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </Station>
  );
}
