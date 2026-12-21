import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/studio/PageHero";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Resume: AI Engineer CV",
  description: `The CV of ${profile.fullName}, AI Engineer and Forward Deployed Engineer in Dubai: experience, projects, skills and education.`,
  path: "/resume",
});

export default function ResumePage() {
  return (
    <PageHero station="education" className="min-[1024px]:w-[min(820px,60vw)]">
      <header className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          Back home
        </Link>
        <h1 className="hud text-gold">{profile.fullName}</h1>
      </header>

      <div className="panel mt-8 overflow-hidden">
        {/* The #toolbar=0&navpanes=0 hash hides the PDF viewer's own toolbar
            in Chromium-based browsers; Firefox/Safari may still show their
            own viewer chrome, which is an acceptable platform limitation. */}
        <iframe
          src="/resume.pdf#toolbar=0&navpanes=0"
          title={`${profile.fullName} — Resume`}
          className="aspect-[1/1.42] w-full min-[1024px]:aspect-auto min-[1024px]:h-[85vh]"
        />
      </div>
    </PageHero>
  );
}
