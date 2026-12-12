import { SectionHeader } from "@/components/layout/SectionHeader";
import {
  LogoMarquee,
  certLogoItems,
  educationLogoItems,
  stackLogoItems,
} from "@/components/ui/LogoMarquee";

export function StackMarquee() {
  return (
    <section className="border-y border-hairline bg-elevated/30 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeader
          index="06"
          label="In motion"
          title="Built with tools"
          accent="that ship"
        />
      </div>

      <div className="space-y-6">
        <LogoMarquee items={stackLogoItems} direction="left" />
        <LogoMarquee items={certLogoItems} direction="right" />
        <LogoMarquee items={educationLogoItems} direction="left" />
      </div>
    </section>
  );
}
