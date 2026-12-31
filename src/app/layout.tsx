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
import { SiteAnalytics } from "@/components/ui/SiteAnalytics";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { profile } from "@/content/profile";
import { siteSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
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

const HOME_TITLE = `${profile.fullName} | AI Engineer & Forward Deployed Engineer in Dubai`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: HOME_TITLE,
    template: `%s | ${profile.fullName}`,
  },
  description: profile.metaDescription,
  keywords: [
    "AI Engineer",
    "AI Engineer Dubai",
    "Forward Deployed Engineer",
    "Forward Deployed Engineer Dubai",
    "Generative AI Engineer UAE",
    "Agentic AI Engineer",
    "AI Automation Engineer",
    "AI Solutions Engineer",
    "AI-Native Software Development",
    "Enterprise Automation",
    "Workflow Automation",
    "LLM Engineer",
    "RAG",
    "Dubai",
    profile.fullName,
    ...profile.alternateName,
  ],
  authors: [{ name: profile.fullName, url: profile.siteUrl }],
  creator: profile.fullName,
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: profile.siteUrl,
    siteName: profile.fullName,
    title: HOME_TITLE,
    description: profile.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: profile.metaDescription,
  },
  robots: { index: true, follow: true },
  verification: {
    google: profile.googleSiteVerification || undefined,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <head>
        <JsonLd data={siteSchema} />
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
        <SiteAnalytics />
      </body>
    </html>
  );
}
