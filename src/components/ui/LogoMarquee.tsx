import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  AwsIcon,
  ClaudeIcon,
  DockerIcon,
  FastApiIcon,
  LangChainIcon,
  NextIcon,
  PostgresIcon,
  PythonIcon,
  TypeScriptIcon,
} from "@/components/ui/StackIcons";

/** A cropped logo image, shown in the same circular white badge as Recognition's. */
function LogoBadge({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="grid size-7 place-items-center rounded-full bg-white p-1">
      <Image
        src={src}
        alt={alt}
        width={28}
        height={28}
        className="h-full w-full object-contain"
      />
    </span>
  );
}

type LogoItem = {
  name: string;
  icon: ReactNode;
};

type Props = {
  items: LogoItem[];
  /** Scroll direction of this row; rows alternate when stacked. */
  direction?: "left" | "right";
  className?: string;
};

/**
 * Continuous horizontal scroller, CSS-only. The track is duplicated so the
 * loop is seamless, with the copy hidden from assistive tech; the animation
 * and edge mask live in globals.css.
 */
export function LogoMarquee({ items, direction = "left", className }: Props) {
  return (
    <div
      className={cn(
        "marquee",
        direction === "right" && "marquee-reverse",
        className,
      )}
    >
      <div className="marquee-track">
        {[false, true].map((duplicate) => (
          <div
            key={String(duplicate)}
            aria-hidden={duplicate || undefined}
            className="flex shrink-0"
          >
            {items.map((item) => (
              <span
                key={item.name}
                className="flex shrink-0 items-center gap-3 px-6 text-muted transition-colors hover:text-gold"
              >
                <span aria-hidden className="shrink-0">
                  {item.icon}
                </span>
                <span className="hud whitespace-nowrap">{item.name}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export const stackLogoItems: LogoItem[] = [
  { name: "Next.js", icon: <NextIcon className="size-7" /> },
  { name: "TypeScript", icon: <TypeScriptIcon className="size-7" /> },
  { name: "Python", icon: <PythonIcon className="size-7" /> },
  { name: "FastAPI", icon: <FastApiIcon className="size-7" /> },
  { name: "PostgreSQL", icon: <PostgresIcon className="size-7" /> },
  { name: "Docker", icon: <DockerIcon className="size-7" /> },
  { name: "AWS", icon: <AwsIcon className="size-7" /> },
  { name: "LangChain", icon: <LangChainIcon className="size-7" /> },
  { name: "Claude", icon: <ClaudeIcon className="size-7" /> },
];

export const certLogoItems: LogoItem[] = [
  {
    name: "Google",
    icon: <LogoBadge src="/logos/google.png" alt="Google" />,
  },
  { name: "IBM", icon: <LogoBadge src="/logos/ibm.png" alt="IBM" /> },
  {
    name: "Coursera",
    icon: <LogoBadge src="/logos/coursera.png" alt="Coursera" />,
  },
  {
    name: "I.T.Vedant",
    icon: <LogoBadge src="/logos/itvedant.png" alt="I.T.Vedant" />,
  },
];

export const educationLogoItems: LogoItem[] = [
  {
    name: "MIT World Peace University",
    icon: (
      <LogoBadge src="/logos/mitwpu.png" alt="MIT World Peace University" />
    ),
  },
  {
    name: "Tilak Maharashtra Vidyapeeth",
    icon: <LogoBadge src="/logos/tmv.png" alt="Tilak Maharashtra Vidyapeeth" />,
  },
];
