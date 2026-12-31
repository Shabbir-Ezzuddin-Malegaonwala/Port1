"use client";

import { Analytics } from "@vercel/analytics/next";

/**
 * Vercel Web Analytics: cookieless page views only. Query strings are dropped
 * before sending, so nothing typed into a URL is ever recorded. Recruiter
 * conversion is read from visits to /contact and /resume (custom events need a
 * paid plan).
 */
export function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => ({ ...event, url: event.url.split("?")[0] })}
    />
  );
}
