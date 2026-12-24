import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
} from "@/components/ui/BrandIcons";
import { Station } from "@/components/studio/Station";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";

export function ContactCTA() {
  return (
    <Station name="contact" flush>
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="hud text-gold">09</span>
          <span className="hud">Contact</span>
        </div>

        <h2 className="display mt-7 text-balance text-[clamp(2.5rem,4.4vw,4.25rem)]">
          Let&apos;s turn AI into
          <span className="accent"> your advantage.</span>
        </h2>

        <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted">
          {profile.availabilityLine}. Email, WhatsApp or call: I read every
          message and reply personally.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-canvas transition-transform duration-200 hover:scale-[0.98]"
          >
            <Mail className="size-4" />
            {profile.email}
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-elevated px-6 py-3 text-sm font-medium transition-colors hover:bg-overlay"
          >
            More ways to reach me
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="-ml-3 mt-8 flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid size-11 place-items-center text-muted transition-colors hover:bg-ink/8 hover:text-ink"
          >
            <GithubIcon className="size-4.5" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="grid size-11 place-items-center text-muted transition-colors hover:bg-ink/8 hover:text-ink"
          >
            <LinkedinIcon className="size-4.5" />
          </a>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="grid size-11 place-items-center text-muted transition-colors hover:bg-ink/8 hover:text-ink"
          >
            <WhatsappIcon className="size-4.5" />
          </a>
          <a
            href={profile.phoneHref}
            aria-label={`Call ${profile.phone}`}
            className="grid size-11 place-items-center text-muted transition-colors hover:bg-ink/8 hover:text-ink"
          >
            <Phone className="size-4.5" />
          </a>
        </div>
      </Reveal>
    </Station>
  );
}
