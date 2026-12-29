import { ArrowUpRight, Award, BadgeCheck, Mic } from "lucide-react";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Station } from "@/components/studio/Station";
import { LogoPlate } from "@/components/ui/LogoPlate";
import { Reveal } from "@/components/ui/Reveal";
import { achievements, certifications } from "@/content/career";

const ICONS = [Award, BadgeCheck, Mic];

export function Certifications() {
  return (
    <Station name="certifications">
      <SectionHeader
        index="07"
        label="Certifications"
        title="Certified, and"
        accent="comfortable on a stage"
      />

      <ul className="space-y-6">
        {certifications.map((c, i) => (
          <Reveal
            key={c.name}
            as="li"
            delay={i * 0.06}
            className="panel bg-elevated/90 p-6"
          >
            {c.logo && (
              <LogoPlate
                src={c.logo}
                alt={`${c.issuer.split(" · ")[0]} logo`}
                className="h-40"
              />
            )}

            <div className="mt-6 flex items-center justify-between gap-5">
              <div>
                <h3 className="text-balance text-xl font-semibold leading-snug tracking-[-0.02em]">
                  {c.name}
                </h3>
                <p className="hud mt-2">{c.issuer}</p>
              </div>
              {c.link && (
                <a
                  href={c.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Verify ${c.name}`}
                  className="grid size-12 shrink-0 place-items-center rounded-full border border-hairline text-gold transition-colors hover:border-gold/35 hover:bg-gold/12"
                >
                  <ArrowUpRight className="size-5" aria-hidden />
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </ul>

      <div className="mt-20">
        <Reveal className="flex items-center gap-4">
          <h3 className="hud text-gold">Achievements</h3>
          <span className="rule-fade flex-1" aria-hidden />
        </Reveal>
        <ul className="mt-6 space-y-5">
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
                  <h4 className="font-medium">{a.title}</h4>
                </div>
                <p className="mt-2.5 leading-relaxed text-muted">{a.detail}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Station>
  );
}
