import type { Metadata } from "next";
import { Intro } from "@/components/sections/Intro";
import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { Capabilities } from "@/components/sections/Capabilities";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Stack } from "@/components/sections/Stack";
import { Certifications } from "@/components/sections/Certifications";
import { Languages } from "@/components/sections/Languages";
import { ContactCTA } from "@/components/sections/ContactCTA";

/** Title, description and social cards are the site defaults in layout.tsx. */
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Intro />
      <Hero />
      <ProofStrip />
      <Capabilities />
      <SelectedWork />
      <Experience />
      <Education />
      <Stack />
      <Certifications />
      <Languages />
      <ContactCTA />
    </>
  );
}
