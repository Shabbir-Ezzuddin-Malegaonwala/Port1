# AI search visibility report

Actual results only. A platform that could not be queried from this environment is marked
"not tested", with the queries ready for the owner to run. Repeat monthly.

## Crawler access (31 December 2026)

`robots.txt` is `User-Agent: * / Allow: /` with the sitemap. Every crawler below received HTTP 200
on `/`, `/sitemap.xml`, `/robots.txt` and an expertise page (tested with each user agent string).
Vercel firewall: default rules, no custom blocks, no attack mitigation active.

| Purpose | Crawlers | Current permission |
| --- | --- | --- |
| Search indexing | Googlebot, Bingbot, DuckDuckBot, Applebot | Allowed |
| AI search answers (index for citations) | OAI-SearchBot (ChatGPT search), Claude-SearchBot, PerplexityBot | Allowed |
| User-requested browsing (fetch a page when a user asks) | ChatGPT-User, Claude-User, Perplexity-User | Allowed |
| Model training | GPTBot (OpenAI), ClaudeBot (Anthropic), Google-Extended (Gemini training control token), CCBot (Common Crawl), Applebot-Extended | **Allowed (unchanged; owner decision)** |

Training permissions were reported, not changed. **Owner decision, 31 December 2026: keep all crawler permissions as they are** (search, AI search and user browsing allowed; training crawlers also allowed). Revisit only on the owner's instruction. Blocking training crawlers would not reduce
search or AI-answer visibility, because the search and user-browsing agents are separate. To opt
out of training later, add `Disallow: /` groups for GPTBot, ClaudeBot, Google-Extended, CCBot and
Applebot-Extended in `src/app/robots.ts`.

## AI-readable files

- `https://semcorp.vercel.app/llms.txt`: identity, summary, skills, certifications, the seven
  expertise pages, all case studies with status, articles, contact and profiles.
- `https://semcorp.vercel.app/llms-full.txt`: the same plus full biography, experience highlights,
  each case study's problem, what was built, technology and results, expertise FAQs, and article
  takeaways with the measured/projected note.
- Both are generated at build time from `src/content/*`, so they cannot disagree with the pages.
  They are optional discovery aids; no assistant guarantees it reads or ranks them.
- `npm run build` now runs `scripts/check-seo.mjs`, which fails the deploy if either file is missing
  or links to a page that does not exist.

## Test results, 31 December 2026

| Platform | Query | Profile mentioned | Portfolio cited | Sources used | Accuracy | Recommended improvement |
| --- | --- | --- | --- | --- | --- | --- |
| Claude (web search) | Shabbir Ezzuddin AI Engineer | No ("didn't turn up anyone named Shabbir Ezzuddin") | No | Twine, Toptal, LinkedIn, GitHub, flowcv, peerlist profiles of other people | n/a | Get the portfolio and LinkedIn indexed for the name; own domain; consistent name on every profile |
| Claude (web search) | Forward Deployed Engineer Dubai portfolio | No | No | Job postings (OpenAI, GulfTalent, Bayt, Greenhouse) | n/a | FDE page and article exist; need external links pointing to them |
| Claude (web search) | agentic AI engineer Dubai portfolio case studies LangGraph RAG | No | No | Toptal, GitHub Pages portfolios, LinkedIn, Fiverr, Notion | n/a | Same intent our expertise page answers; competitors win through GitHub Pages and marketplace profiles that link out |
| Claude (web search) | hire Claude Code developer Dubai | No | No | Job boards, Toptal, Upwork, Freelancer, agencies | n/a | `/expertise/claude-code` (new); a Claude Code profile on a marketplace the owner already uses would add a cited source |
| Claude (web search) | AI automation engineer available immediately Dubai | No | No | Indeed, GulfTalent, Dubizzle "jobs wanted", Upwork | n/a | GulfTalent and Bayt candidate profiles linking to the portfolio |
| Third-party web index | Shabbir Ezzuddin | Old student LinkedIn only (3rd) | No | LinkedIn, doctor listings for a similar name | Old LinkedIn is outdated | See branded actions in `progress.md` |
| Third-party web index | Shabbir Ezzuddin AI Engineer Dubai | Main LinkedIn (2nd) | No | LinkedIn | LinkedIn headline outdated ("Data Scientist") | Update LinkedIn headline and experience entry |
| ChatGPT search | all queries below | not tested | not tested | not tested | not tested | Owner to run |
| Gemini | all queries below | not tested | not tested | not tested | not tested | Owner to run |
| Perplexity | all queries below | not tested | not tested | not tested | not tested | Owner to run |
| Microsoft Copilot | all queries below | not tested | not tested | not tested | not tested | Owner to run |

Note: the new pages, `llms.txt` and the hire block went live on 31 December, after these tests;
the next run measures their effect.

## Recurring checklist (monthly, first Monday; about 30 minutes)

Use exactly these ten queries on all five platforms, signed out or in a fresh chat, with web
search on, so months stay comparable. Do not reword them.

| # | Query | Type |
| --- | --- | --- |
| Q1 | Shabbir Ezzuddin | Branded |
| Q2 | Shabbir Ezzuddin AI Engineer Dubai | Branded |
| Q3 | AI engineer Dubai available immediately | Dubai |
| Q4 | agentic AI engineer Dubai | Dubai |
| Q5 | AI automation engineer Dubai portfolio | Dubai |
| Q6 | data analyst Dubai Python SQL portfolio | Dubai |
| Q7 | hire AI engineer remote agentic AI | Global |
| Q8 | Claude Code developer portfolio | Global |
| Q9 | LLM application developer available for remote work | Global |
| Q10 | forward deployed AI engineer candidate | Global |

Platforms: ChatGPT (search on), Gemini, Claude (web search on), Perplexity, Microsoft Copilot.

For every platform and query, record one row in the log below:
1. Mentioned: yes or no (the answer names Shabbir Ezzuddin).
2. Portfolio cited: yes or no (a semcorp.vercel.app link appears in the sources).
3. Sources: the domains the answer cited.
4. Accuracy: correct, or list each wrong fact (role, location, employer, skills, dates).
5. Date.

Then add one line per month to the summary: mentions out of 50, citations out of 50, and errors found.

### Monthly summary

| Month | Mentions (of 50) | Portfolio citations (of 50) | Factual errors | Notes |
| --- | --- | --- | --- | --- |
| Dec 2026 (Claude only, 5 queries) | 0 of 5 | 0 of 5 | none (not mentioned) | baseline, before the new pages went live |

### Log

| Date | Platform | Query # | Mentioned | Cited | Sources | Accuracy |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

## What moves AI-answer visibility (evidence from these tests)

1. Answers cite pages that already rank in web search, so web search ranking comes first.
2. For candidate queries, answers lean on marketplace and job-board profiles (Toptal, Upwork,
   Twine, GulfTalent, Bayt, Dubizzle) and GitHub Pages portfolios. Profiles the owner creates there,
   each linking to the portfolio, give answers a citable path to it.
3. The first-party facts are now consistent across pages, structured data and `llms.txt`, so when
   an answer does read the site it gets the same verified story.
