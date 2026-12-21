import type { Metadata } from "next";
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

import { JsonLd } from "@/components/ui/JsonLd";
import { profile } from "@/content/profile";
import { profilePageSchema } from "@/lib/schema";

/** Title, description and social cards are the site defaults in layout.tsx. */
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <JsonLd data={profilePageSchema("", profile.fullName)} />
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
