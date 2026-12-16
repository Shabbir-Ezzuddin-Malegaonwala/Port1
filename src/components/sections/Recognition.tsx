import Image from "next/image";
import { Award, BadgeCheck, Mic } from "lucide-react";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Station } from "@/components/studio/Station";
import { Reveal } from "@/components/ui/Reveal";
import { achievements, certifications, languages } from "@/content/career";

const ICONS = [Award, BadgeCheck, Mic];

export function Recognition() {
  return (
    <Station name="recognition">
      <SectionHeader
        index="07"
        label="Recognition"
        title="Certified, and"
        accent="comfortable on a stage"
      />

      <div className="space-y-12">
        <div>
          <p className="hud">Certifications</p>
          <ul className="mt-5 divide-y divide-hairline overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-elevated">
            {certifications.map((c, i) => {
              const body = (
                <>
                  {c.logo && (
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white p-1.5">
                      <Image
                        src={c.logo}
                        alt=""
                        width={32}
                        height={32}
                        className="h-full w-full object-contain"
                      />
                    </span>
                  )}
                  <span>
                    <span className="block font-medium leading-snug">
                      {c.name}
                    </span>
                    <span className="hud mt-0.5 block">{c.issuer}</span>
                  </span>
                </>
              );

              return (
                <Reveal
                  key={c.name}
                  as="li"
                  delay={i * 0.06}
                  className="tilt bg-elevated"
                >
                  {c.link ? (
                    <a
                      href={c.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-4 px-6 py-5 transition-colors hover:bg-overlay"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 px-6 py-5">
                      {body}
                    </div>
                  )}
                </Reveal>
              );
            })}
          </ul>

          <p className="hud mt-10">Languages</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {languages.map((l) => (
              <li
                key={l}
                className="rounded-full border border-hairline bg-elevated/90 px-3 py-1.5 text-sm text-ink/85"
              >
                {l}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="hud">Achievements</p>
          <ul className="mt-5 space-y-5">
            {achievements.map((a, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <Reveal
                  key={a.title}
                  as="li"
                  delay={i * 0.06}
                  className="panel bg-elevated/90 p-6"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="size-4.5 text-gold" aria-hidden />
                    <h3 className="font-medium">{a.title}</h3>
                  </div>
                  <p className="mt-2.5 leading-relaxed text-muted">
                    {a.detail}
                  </p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </Station>
  );
}
