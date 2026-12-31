# Weekly SEO routine (about 15 minutes)

Do this once a week, same day. Results go into `dashboard.md`; evidence for any site change goes
into `progress.md`.

## 1. Export Search Console data (5 minutes)

1. Search Console → property `https://semcorp.vercel.app/` → **Performance** → **Search results**.
2. Date range: **Last 7 days**. Search type: Web.
3. **Export** (top right) → **Download CSV**. You get a zip.
4. Unzip it into `docs/seo/gsc/YYYY-MM-DD/` (the week-ending date). It contains `Queries.csv`,
   `Pages.csv`, `Countries.csv` and others.
5. Keep raw exports local. Do not commit them: `docs/seo/gsc/` is listed in `.gitignore`.

## 2. Summarise and update the dashboard (3 minutes)

```bash
node scripts/gsc-summary.mjs docs/seo/gsc/YYYY-MM-DD
```

It prints totals, branded vs non-branded impressions and clicks, UAE impressions, the top 15
recruiter-intent queries, the top 10 pages and a ready row for the weekly table. Paste the row into
`dashboard.md` and replace each `fill` with the values from steps 3 to 5.

Indexed pages: Search Console → **Indexing** → **Pages** → "Indexed" count.

## 3. Vercel Web Analytics (2 minutes)

Vercel → project → **Analytics**, last 7 days:

- Visitors and page views.
- Visits to `/contact` and `/resume`: the recruiter-conversion proxies.
- Top referrers, especially `linkedin.com`, `github.com`, `dev.to`, `bayt.com`, `gulftalent.com`.

Custom click events (for example, clicks on the LinkedIn button) need a paid Vercel plan, so they
are not used. Analytics is cookieless and collects no personal data.

## 4. Bing Webmaster Tools (2 minutes)

Search Performance: impressions and clicks for the week. Check for new SEO issues and that the last
IndexNow submissions were received (URL Submission page).

## 5. Enquiries (1 minute)

Count genuine recruiter or client enquiries received this week (email, WhatsApp, LinkedIn) that
mention the portfolio or a page on it. Record only the count, no names.

## Monthly

- Run the AI-visibility checklist in `ai-visibility-report.md` with the same queries on ChatGPT,
  Gemini, Claude, Perplexity and Copilot.
- Look at the four-week trend in `dashboard.md`.

## Rule for changing the site

Change site content only when a metric or query data justifies it, for example a page with
impressions but no clicks (rewrite its title and description), a recruiter query with impressions
where no page answers it well (strengthen the matching page), or an enquiry that asked a question
the site does not answer. Record the evidence and the change, with the date, in `progress.md`.
Never add a page or claim without a case study behind it.
