import { SectionHeader } from "@/components/layout/SectionHeader";
import { Station } from "@/components/studio/Station";
import { Reveal } from "@/components/ui/Reveal";
import { languages } from "@/content/career";
import { SCRIPT_FONT, scriptSymbol } from "@/lib/scripts";

export function Languages() {
  return (
    <Station name="languages">
      <SectionHeader index="08" title="Languages" />

      <ul className="grid grid-cols-2 gap-4">
        {languages.map((language, i) => (
          <Reveal
            key={language}
            as="li"
            delay={i * 0.06}
            // The first takes the full row, so five tiles close the grid.
            className="panel flex min-h-44 flex-col justify-between gap-6 bg-elevated/90 p-6 first:col-span-2"
          >
            <span
              aria-hidden
              className="text-[clamp(3.5rem,5vw,4.75rem)] leading-[1.15] text-gold"
              style={{ fontFamily: SCRIPT_FONT }}
            >
              {scriptSymbol(language)}
            </span>
            <span className="text-xl font-semibold tracking-[-0.02em]">
              {language}
            </span>
          </Reveal>
        ))}
      </ul>
    </Station>
  );
}
