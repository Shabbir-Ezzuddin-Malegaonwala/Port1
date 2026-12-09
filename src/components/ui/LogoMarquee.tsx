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
 * loop is seamless; the animation and edge mask live in globals.css.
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
        {[...items, ...items].map((item, i) => (
          <span
            key={`${item.name}-${i}`}
            className="flex shrink-0 items-center gap-3 px-6 text-muted transition-colors hover:text-gold"
          >
            <span aria-hidden className="shrink-0">
              {item.icon}
            </span>
            <span className="hud whitespace-nowrap">{item.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * The one row wired up today. Two more (certifications, education) are
 * intended once logo image assets are supplied for them.
 */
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
