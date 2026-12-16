import { SectionHeader } from "@/components/layout/SectionHeader";
import {
  LogoMarquee,
  certLogoItems,
  educationLogoItems,
  stackLogoItems,
} from "@/components/ui/LogoMarquee";
import { MarqueeGroup } from "@/components/ui/MarqueeGroup";

/** Opaque band that closes the stack station (see Stack). */
export function StackMarquee() {
  return (
    <div className="border-y border-hairline bg-canvas py-20 md:py-24">
      <div className="shell">
        <SectionHeader
          index="06"
          label="In motion"
          title="Built with tools"
          accent="that ship"
        />
      </div>

      <MarqueeGroup>
        <LogoMarquee items={stackLogoItems} direction="left" />
        <LogoMarquee items={certLogoItems} direction="right" />
        <LogoMarquee items={educationLogoItems} direction="left" />
      </MarqueeGroup>
    </div>
  );
}
