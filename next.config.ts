import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The PDF CV carries employment dates, so it stays out of search results
  // (and out of pages that embed it); visitors can still open and download it.
  async headers() {
    return [
      {
        source: "/resume.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/work/digivyapar",
        destination: "/work/furat",
        permanent: true,
      },
    ];
  },
  // cacheComponents is off: this site is fully static, so its dynamic-IO rules
  // add build constraints (Suspense around every Date/clock read) for no gain.
  // partialPrefetching depends on it, so that goes too.
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
