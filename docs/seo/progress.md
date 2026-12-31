# SEO progress report

Newest first. Figures are measured unless marked otherwise.

## 31 December 2026 (monitoring phase set up)

### Completed
- Crawler permissions kept unchanged by owner decision (documented in `ai-visibility-report.md`).
- Vercel Web Analytics enabled (Hobby plan, no charge; collection pauses at the plan limit).
  Cookieless; query strings dropped before sending. Recruiter conversion is read from visits to
  `/contact` and `/resume` (custom events need a paid plan).
- Pre-release gate: `.github/workflows/ci.yml` runs types, lint, unit tests and a full build with
  the SEO check on every pull request into `staging` and `main`; the live check after deploy stays.
- Reconsidered terms on evidence: MCP (practical use, no server published), vibe coding (FAQ on the
  difference), Claude Code (public rulebook), technical SEO and website operations (new case study
  `/work/portfolio-platform`, own site only). Claude certification still not claimed.
- New public CV `public/resume.pdf`, generated from content (`npm run build:cv`): no employment
  dates, durations or CGPA. Now indexable (the `noindex` header was removed).
- `external-profile-plan.md`, `weekly-process.md`, `scripts/gsc-summary.mjs` (13 tests), and a fixed
  monthly AI-visibility checklist (10 queries x 5 platforms).

### From here
Monitoring and distribution only. Site content changes only when Search Console, analytics or
AI-visibility data justify them, with the evidence recorded here.

## 31 December 2026 (recruiter and AI-search discovery)

### Completed
- Keyword research: `master-keyword-research.csv` (141 terms, 13 clusters incl. international and
  remote). Demand evidence from Google autocomplete (UAE and global); volumes and competition unknown
  (no Keyword Planner or Search Console access); Bing suggestions returned no data.
- `keyword-page-map.md`: every page mapped to one intent; terms without evidence (MCP, Claude
  certification, client SEO) deliberately not targeted.
- Three new expertise pages: `/expertise/data-analytics`, `/expertise/ai-integration`,
  `/expertise/claude-code`; the four existing pages strengthened. 36 sitemap URLs.
- Search titles and descriptions rewritten for 19 case studies and 5 articles (titles 49–60
  characters with the name suffix, descriptions 145–158).
- Hire block on every expertise page, case study and article: Dubai, available immediately,
  Contact, CV, GitHub, LinkedIn. Availability line now says "in Dubai or remote".
- Person JSON-LD: `hasCredential` for the three listed certificates, wider `knowsAbout`.
- `/llms.txt` and `/llms-full.txt` generated from content.
- `postbuild` SEO check (`scripts/check-seo.mjs`); negative-tested against seven planted faults.
- Docs: `dashboard.md` (weekly baseline), `ai-visibility-report.md`, `linkedin-posts.md`,
  `cross-posting.md`.

## 31 December 2026

### Completed (deployed; Google has not yet shown the results)
- Favicon: the gold SEM logo replaces the old hooded-figure icon. Files in `src/app`:
  `favicon.ico` (16, 32, 48 px, the original file), `icon.png` (192 px, the original file),
  `icon1.png` (96 px), `icon2.png` (48 px, the ICO's own 48 px frame), `apple-icon.png` (180 px).
  Public URLs: `https://semcorp.vercel.app/favicon.ico` and `https://semcorp.vercel.app/icon.png`.
  Before: the only icon was 256 x 256 (Google requires a multiple of 48 px) and `/favicon.ico`
  returned 404.
- Site name: WebSite JSON-LD on the home page has `name` "Shabbir Ezzuddin" and `alternateName`
  "SEMcorp", with `url` equal to the home canonical. Open Graph `og:site_name` is
  "Shabbir Ezzuddin"; home title starts with "Shabbir Ezzuddin". One WebSite node, one Person node.
- Employment dates removed from public pages: the experience entry no longer shows
  "Jan 2025 – Dec 2026", and the About text no longer says "From January 2025 to December 2026".
  Company, job title and responsibilities unchanged. Case-study years, article dates and sitemap
  dates kept.
- `/resume.pdf` now sends `X-Robots-Tag: noindex`: the PDF CV shows employment dates (and a CGPA),
  so it stays out of search results but can still be opened and downloaded.
- Home page `<h1>` now starts with "Shabbir Ezzuddin · AI Engineer & Forward Deployed Engineer"
  (before, the name sat only in a label above the heading).
- Identity links: "About Shabbir Ezzuddin" label on the About page; article and expertise bylines
  link "Shabbir Ezzuddin" to `/about`.

### Search visibility on 31 December (third-party index, not Google)
- "Shabbir Ezzuddin": the top 10 are a Miami doctor with a similar name (Ezuddin) and the old
  student LinkedIn profile (3rd). The portfolio is not in the top 10 of this index.
- "Shabbir Ezzuddin AI Engineer Dubai": main LinkedIn profile 2nd; portfolio not in the top 8.
- `site:semcorp.vercel.app`: 14 pages indexed (home, About, 10 case studies, 2 expertise pages).
- Owner's Google observation: LinkedIn first, portfolio lower, globe favicon, site name "Vercel".

### Findings
- GitHub profile is correct live (bio, Dubai, UAE, portfolio link). The student bio in Google is an
  old cached snippet; it updates when Google recrawls github.com.
- Main LinkedIn profile, public snippet: headline "Data Scientist @ Rubikon Labs" and
  "AI Engineer at Rubikon Labs, January 2026 – Present". This differs from the portfolio
  (Generative AI Engineer). The owner should correct it from their records.
- Search Console live test: production answers 200 in under 0.5 s to Googlebot,
  Google-InspectionTool and Googlebot-Image user agents; robots.txt allows everything; the Vercel
  firewall has no custom rules and no attack mitigation active. No server-side block was found.
- `www.semcorp.com` is attached to the Vercel project but resolves to an unrelated server
  (47.100.35.50). It does not serve this site.

### Manual actions
- Search Console: request indexing for `/` once the live test works again, so Google refetches
  the favicon and site name. Send the exact live-test error text for diagnosis.
- Replace `public/resume.pdf` with a version without employment dates and CGPA, if wanted.
- LinkedIn: update the headline and correct the experience entry; set the website to the portfolio.

## 29 December 2026

### Completed
- Bing Webmaster Tools connected by the owner; URL Inspection shows the site indexed.
- Image alt text: every `<img>` on all 33 sitemap pages has descriptive alt text (server HTML and
  rendered DOM audited). Fixes Bing's five empty-alt findings (education and certification logos).
- IndexNow: key file, `scripts/indexnow.mjs` (tests: `npm run test:indexnow`) and a GitHub workflow
  that submits pages changed in the last 3 days after each successful production deploy of `main`.
  First submissions answered 200 OK, including the six Insights pages.
- Insights section: `/insights` and five articles with BlogPosting, FAQPage and breadcrumb schema,
  linked to and from the case studies and expertise pages that back them.
- Phones on inner pages show a still of the studio instead of loading the 3D scene.
- Heading order fixed on work cards; ParkSecure title shortened to 59 characters.
- Real-Estate-Jordan repository link removed from the case study (case study kept).
- GitHub: bio, location (Dubai, UAE), profile README, and descriptions, topics and homepage links
  for NexaDesk, BuddyAI, StockPilot, Career-Coach-Agent, Pulse and Finance. NexaDesk and Pulse
  README introductions rewritten.

### Lighthouse, mobile, production (two runs each)

| Page | Before (score, TBT, page weight) | After |
| --- | --- | --- |
| `/` | 62–65, 11.0–12.8 s, 2.5 MB | 60, 12.7–14.1 s, 2.5 MB (unchanged by design: live scene kept) |
| `/work` | 68, 10.6–11.1 s, 1.75 MB | 73–74, 1.0–1.1 s, 0.6 MB |
| `/about` | 70, 10.5 s, 1.6 MB | 75–76, 1.1–1.2 s, 0.44 MB |
| `/work/nexadesk` | 69, 10.2–10.8 s, 1.6 MB | 70–77, 1.0–1.9 s, 0.47 MB |
| `/expertise/agentic-ai-engineering` | 69, 10.4–11.1 s, 1.6 MB | 74, 1.1–1.2 s, 0.45 MB |
| `/insights/reducing-llm-operating-costs` | new | 73–75, 1.1–1.2 s, 0.45 MB |

SEO 100 and accessibility 100 on every page measured. Remaining inner-page blocking time is
React hydration and the animation library (about 0.8 s of script under 4x CPU throttling).

### Search visibility (third-party index, not Search Console)
- 14 pages indexed (8 on 26 Dec, 1 on 24 Dec).
- "Shabbir Ezzuddin": LinkedIn 1st, GitHub 2nd, portfolio 3rd, About page 6th.

### Remaining issues
- Home page on phones: 60–65, from the live 3D scene and opening flight (kept by design).
- Search Console data (queries, positions) not yet available to review.

### Manual actions for the owner
- Google Search Console: submit `sitemap.xml`; request indexing for `/`, `/about`, `/insights`.
- Bing: submit `sitemap.xml` if not listed.
- GitHub: pin the six repositories (no API exists for profile pins).
- LinkedIn: headline, About, Featured and website link (text in `external-presence.md`);
  old student account cleanup steps in the same file.

## 26 December 2026
- Name variants in Person schema (`alternateName`), portrait as the Person image, image sitemap.
- FAQ sections on expertise pages, contact page "Working together" section.

## 24 December 2026
- Four expertise pages, case-study metadata, CollectionPage and breadcrumb schema, sitemap dates.
