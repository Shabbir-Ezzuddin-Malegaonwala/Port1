import type { Metadata } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { Intro } from "@/components/sections/Intro";
import { StudioCanvas } from "@/components/studio/StudioCanvas";
import { Aurora } from "@/components/ui/Aurora";
import { Preloader } from "@/components/ui/Preloader";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { profile } from "@/content/profile";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

/** The .accent phrase only. */
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.fullName} · AI Engineer, Generative AI & Agentic AI`,
    template: `%s · ${profile.fullName}`,
  },
  description:
    "Dubai-based AI Engineer building generative AI, agentic AI and enterprise automation that remove repetitive work and deliver measurable outcomes. Explore the work.",
  keywords: [
    "AI Engineer",
    "Generative AI Engineer",
    "Forward Deployed Engineer",
    "Agentic AI",
    "AI-Native Software Development",
    "Enterprise Automation",
    "LLM Engineer",
    "RAG",
    "Dubai",
    "Shabbir Ezzuddin Malegaonwala",
  ],
  authors: [{ name: profile.fullName, url: profile.siteUrl }],
  creator: profile.fullName,
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: profile.siteUrl,
    siteName: profile.fullName,
    title: `${profile.fullName} · AI Engineer, Generative AI & Agentic AI`,
    description:
      "Dubai-based AI Engineer: generative AI, agentic AI and enterprise automation, built to run in the real world.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} · AI Engineer, Generative AI & Agentic AI`,
    description:
      "Dubai-based AI Engineer: generative AI, agentic AI and enterprise automation, built to run in the real world.",
  },
  robots: { index: true, follow: true },
};

const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  url: profile.siteUrl,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  sameAs: [profile.github, profile.linkedin, profile.instagram],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "MIT World Peace University" },
    { "@type": "CollegeOrUniversity", name: "Tilak Maharashtra Vidyapeeth" },
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Generative AI",
    "Large Language Models",
    "Agentic AI",
    "Enterprise Automation",
    "Machine Learning",
    "Data Engineering",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_SCHEMA) }}
        />
        {/* Framer Motion sets initial state (opacity:0) via inline style even
            during SSR. Without JS that never animates in, so force it visible. */}
        <noscript>
          <style>{`.motion-reveal{opacity:1!important;transform:none!important;filter:none!important}.work-swipe{overflow-x:auto!important}[data-intro]{display:none}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">
        {/* Global safety net: disables transform-based Framer Motion
            animations (hover/tap scale, parallax) for prefers-reduced-motion
            users, on top of the explicit useReducedMotion() checks in
            individual components. */}
        <MotionConfig reducedMotion="user">
          <Preloader />
          <Intro />
          <SmoothScroll />
          <Aurora />
          <StudioCanvas />
          <div className="grain" aria-hidden />

          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus: focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:text-canvas"
          >
            Skip to content
          </a>

          <Navbar />
          <main id="main" className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
