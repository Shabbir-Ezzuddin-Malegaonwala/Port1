"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
  { href: "/resume", label: "Resume" },
];

const TAP_SCALE = { whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 } };

/** "page" on the route itself, "true" on anything nested under it. */
function currentState(pathname: string, href: string) {
  if (pathname === href) return "page";
  return pathname.startsWith(`${href}/`) ? "true" : undefined;
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Drawer: lock scroll, trap focus (toggle included), close on Escape, and
  // hand focus back to the toggle.
  useEffect(() => {
    if (!open) return;

    const toggle = toggleRef.current;
    const panel = panelRef.current;
    if (!toggle || !panel) return;

    document.body.style.overflow = "hidden";
    const items = panel.querySelectorAll<HTMLElement>("a, button");
    const focusables = [toggle, ...items];
    items[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      toggle.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500 max-md:border-b md:pointer-events-none md:px-4 md:pt-4",
        scrolled
          ? "max-md:border-hairline max-md:bg-canvas/85 max-md:backdrop-blur-xl"
          : "max-md:border-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="flex items-center justify-between px-6 py-4 sm:max-md:px-10 md:pointer-events-auto md:mx-auto md:grid md:w-full md:max-w-3xl md:grid-cols-[1fr_auto_1fr] md:rounded-full md:border md:border-hairline md:bg-canvas/75 md:py-2 md:pl-6 md:pr-2 md:backdrop-blur-xl"
      >
        <Link href="/" className="group flex items-baseline gap-2.5">
          <span className="text-gold transition-transform duration-300 group-hover:-translate-y-0.5">
            &#9670;
          </span>
          <span className="text-sm tracking-[0.18em] uppercase">
            {profile.initials}
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={currentState(pathname, l.href)}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:text-ink aria-[current]:bg-gold/12 aria-[current]:text-gold"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <motion.a
          href={profile.ctaHref}
          className="btn-primary hidden justify-self-end whitespace-nowrap px-5 py-2.5 md:inline-flex"
          {...TAP_SCALE}
        >
          {profile.ctaLabel}
          <ArrowUpRight className="size-3" />
        </motion.a>

        <div className="flex items-center gap-1 md:hidden">
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-3 grid size-11 place-items-center text-ink transition-colors hover:text-gold"
          >
            {open ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        ref={panelRef}
        hidden={!open}
        className="border-t border-hairline bg-canvas px-6 py-4 md:hidden"
      >
        <ul className="flex flex-col">
          {LINKS.map((l) => (
            <li key={l.href} className="ledger-row py-0">
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={currentState(pathname, l.href)}
                className="block py-5 text-lg text-ink/90 transition-colors hover:text-gold aria-[current]:text-gold"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="mt-5">
            <motion.a
              href={profile.ctaHref}
              onClick={() => setOpen(false)}
              className="btn-primary w-full justify-center"
              {...TAP_SCALE}
            >
              {profile.ctaLabel}
              <ArrowUpRight className="size-3.5" />
            </motion.a>
          </li>
        </ul>
      </div>
    </header>
  );
}
