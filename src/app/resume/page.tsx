import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Resume",
  description: `View ${profile.fullName}'s resume.`,
  path: "/resume",
});

export default function ResumePage() {
  return (
    <div className="shell pb-16 pt-32 md:pt-40">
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
          className="h-[80vh] w-full md:h-[85vh]"
        />
      </div>
    </div>
  );
}
