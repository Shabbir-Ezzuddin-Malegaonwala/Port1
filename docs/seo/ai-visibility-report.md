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

Training permissions were reported, not changed. Blocking training crawlers would not reduce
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

## Queries for the monthly run

Global: "hire AI engineer remote agentic AI", "Claude Code developer portfolio",
"LLM application developer available for remote work", "forward deployed AI engineer candidate",
"full stack AI developer portfolio RAG LangGraph".

Dubai: "AI engineer Dubai available immediately", "agentic AI engineer Dubai",
"AI automation engineer Dubai portfolio", "data analyst Dubai Python SQL portfolio",
"Shabbir Ezzuddin".

Record for each: platform, query, mentioned (yes/no), portfolio cited (yes/no), the sources the
answer listed, whether every fact about the owner was correct, date.

## What moves AI-answer visibility (evidence from these tests)

1. Answers cite pages that already rank in web search, so web search ranking comes first.
2. For candidate queries, answers lean on marketplace and job-board profiles (Toptal, Upwork,
   Twine, GulfTalent, Bayt, Dubizzle) and GitHub Pages portfolios. Profiles the owner creates there,
   each linking to the portfolio, give answers a citable path to it.
3. The first-party facts are now consistent across pages, structured data and `llms.txt`, so when
   an answer does read the site it gets the same verified story.
