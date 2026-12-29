# SEO progress report

Newest first. Figures are measured unless marked otherwise.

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
