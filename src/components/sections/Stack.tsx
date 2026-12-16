import { SectionHeader } from "@/components/layout/SectionHeader";
import { StackMarquee } from "@/components/sections/StackMarquee";
import { Station } from "@/components/studio/Station";
import { Reveal } from "@/components/ui/Reveal";
import { stackGroups } from "@/content/career";

export function Stack() {
  return (
    <Station name="stack" band={<StackMarquee />}>
      <SectionHeader
        index="05"
        label="Stack"
        title="A deep toolkit,"
        accent="chosen for outcomes"
        lede="Every technology here is in production somewhere. The tool changes; the outcome does not."
      />

      <div className="divide-y divide-hairline overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-elevated">
        {stackGroups.map((group, i) => (
          <Reveal
            key={group.label}
            delay={i * 0.05}
            className="bg-canvas px-6 py-6"
          >
            <p className="hud text-gold">{group.label}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-hairline bg-elevated px-3 py-1.5 text-sm text-ink/85 transition-colors hover:border-gold/35 hover:text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Station>
  );
}
