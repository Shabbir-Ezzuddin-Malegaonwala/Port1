import { SectionHeader } from "@/components/layout/SectionHeader";
import { Station } from "@/components/studio/Station";
import { Reveal } from "@/components/ui/Reveal";
import { capabilities } from "@/content/profile";

export function Capabilities() {
  return (
    <Station name="capabilities">
      <SectionHeader
        index="02"
        label="Capabilities"
        title="Three ways I"
        accent="create value"
        lede="Automate the work, build the product, and turn data into a decision you can defend."
      />

      <div className="space-y-4 min-[1024px]:space-y-0">
        {capabilities.map((c, i) => (
          <div
            key={c.index}
            data-capability={i}
            className="min-[1024px]:flex min-[1024px]:min-h-[78vh] min-[1024px]:items-center"
          >
            <Reveal className="max-[1024px]:rounded-[var(--radius-card)] max-[1024px]:border max-[1024px]:border-hairline max-[1024px]:bg-elevated max-[1024px]:p-6">
              <span className="hud text-gold">{c.index}</span>
              <h3 className="display mt-4 text-[clamp(1.75rem,3.2vw,2.75rem)]">
                {c.title}
              </h3>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">
                {c.body}
              </p>

              <ul className="mt-6 space-y-3 border-t border-hairline pt-6">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3 leading-snug text-ink/85">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-gold"
                      aria-hidden
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        ))}
      </div>
    </Station>
  );
}
