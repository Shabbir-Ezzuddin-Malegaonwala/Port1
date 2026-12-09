import { SectionHeader } from "@/components/layout/SectionHeader";
import { LogoMarquee, stackLogoItems } from "@/components/ui/LogoMarquee";

// Two more rows (certifications, education) are intended here once logo
// image assets are supplied for them.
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

      <LogoMarquee items={stackLogoItems} direction="left" />
    </section>
  );
}
