import type { Metadata } from "next";
import { profile } from "@/content/profile";

/**
 * Fits display copy into a search description: whole sentences up to `max`
 * characters, or the text cut at a word when that leaves too little.
 */
export function clipDescription(text: string, max = 160) {
  let out = "";
  for (const sentence of text.match(/[^.!?]+[.!?]+/g) ?? [text]) {
    if ((out + sentence).trim().length > max) break;
    out += sentence;
  }
  if (out.trim().length >= max / 2) return out.trim();
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

type Page = {
  title: string;
  description: string;
  /** Root-relative; resolved against `metadataBase`. */
  path: string;
  type?: "website" | "article";
};

/**
 * Canonical and social metadata for one page. Next replaces `openGraph` and
 * `twitter` wholesale between segments, so everything the layout sets there,
 * the shared card image included, has to be repeated per page.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: Page): Metadata {
  const shareTitle = `${title} | ${profile.fullName}`;
  const images = [
    {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: `${profile.fullName} · ${profile.role}`,
    },
  ];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_AE",
      siteName: profile.fullName,
      url: path,
      title: shareTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images,
    },
  };
}
