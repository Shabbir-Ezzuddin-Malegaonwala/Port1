# SEO performance dashboard

Weekly, newest row last. Never estimate: a figure that was not measured is written as unknown.
Baseline: 31 December 2026.

## How to fill a week (about 15 minutes)

1. **Search Console** → Performance → Search results, last 7 days, compare to previous 7 days.
   - Totals: impressions, clicks, CTR, average position.
   - Queries tab: filter queries containing `shabbir` (branded) and the inverse (non-branded).
   - Country filter: United Arab Emirates.
   - Pages tab: the top 10 pages by impressions.
   - Queries tab: export, then mark recruiter-intent queries (hire, engineer, developer, jobs, CV, Dubai).
2. **Search Console** → Indexing → Pages: the indexed count.
3. **Bing Webmaster Tools** → Search Performance: impressions and clicks.
4. **Vercel Web Analytics** (enabled 31 Dec, cookieless, query strings dropped): visits to `/contact` and `/resume` as recruiter-conversion proxies, and referrers such as linkedin.com and github.com. Full routine: `weekly-process.md`; `node scripts/gsc-summary.mjs <export folder>` prints the table row.
5. **Inbox**: genuine recruiter or client enquiries that mention finding the site.
6. Keyword coverage: count rows in `master-keyword-research.csv` whose status starts with
   "Implemented".

## Weekly table

| Week ending | Impressions (branded / non-branded) | Clicks | CTR | Avg position | UAE impressions | Indexed pages (Google) | Recruiter-intent queries | Referral visits | Genuine enquiries | Keyword coverage |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 31 Dec 2026 (baseline) | unknown / unknown | unknown | unknown | unknown | unknown | unknown (14 in a third-party index) | unknown | unknown (Vercel Web Analytics enabled 31 Dec; first data next week) | unknown (owner to count) | 101 of 123 terms mapped to a page; 19 deliberately not targeted or blocked |

## Performance by target page

Fill from Search Console → Pages. Baseline empty because Search Console data was not exported.

| Page | Target keywords | Impressions | Clicks | Avg position | Week |
| --- | --- | --- | --- | --- | --- |
| `/` | Shabbir Ezzuddin, AI Engineer Dubai | unknown | unknown | unknown | 31 Dec |
| `/expertise/agentic-ai-engineering` | Agentic AI Engineer Dubai, LLM Engineer, RAG | unknown | unknown | unknown | 31 Dec |
| `/expertise/forward-deployed-engineering` | Forward Deployed Engineer Dubai | unknown | unknown | unknown | 31 Dec |
| `/expertise/enterprise-automation` | AI Automation Engineer Dubai | unknown | unknown | unknown | 31 Dec |
| `/expertise/ai-native-software-development` | Software Engineer / Full Stack / Python Developer Dubai | unknown | unknown | unknown | 31 Dec |
| `/expertise/data-analytics` | Data Analyst Dubai | new | new | new | 31 Dec |
| `/expertise/ai-integration` | AI Integration Developer | new | new | new | 31 Dec |
| `/expertise/claude-code` | Claude Code Developer | new | new | new | 31 Dec |

## Baseline facts measured on 31 December 2026

- Branded search (third-party index): the portfolio is not in the top 10 for "Shabbir Ezzuddin";
  the main LinkedIn profile ranks 2nd for "Shabbir Ezzuddin AI Engineer Dubai".
- `site:semcorp.vercel.app` in a third-party index: 14 pages.
- Google UAE autocomplete: 55 of the 123 terms appear as suggestions. Suggestions for role terms are
  dominated by "salary" and "jobs" (job seekers); hiring-side suggestions exist for
  "hire ai engineers in dubai" and "hire ai developers dubai".
- Bing suggestion endpoint returned no data for any term; no Bing keyword data available.
- Search volume and competition: unknown for every term (no Keyword Planner or Search Console access).

## Owner actions that unlock the missing metrics

- Export Search Console Performance (last 3 months, Queries + Pages + Countries) weekly, or grant
  read access so it can be pulled.
