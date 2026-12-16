import { SectionHeader } from "@/components/layout/SectionHeader";
import {
  LogoMarquee,
  certLogoItems,
  educationLogoItems,
  stackLogoItems,
} from "@/components/ui/LogoMarquee";

/** Opaque band that closes the stack station (see Stack). */
export function StackMarquee() {
  return (
    <div className="border-y border-hairline bg-canvas py-20 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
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
    </div>
  );
}
