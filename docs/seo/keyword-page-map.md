# Keyword to page map

31 December 2026. Source of keywords: `master-keyword-research.csv` (123 terms). Rule: one page
per search intent. A keyword variation never gets its own page; it joins the page that already
answers that intent.

Verdicts: **Satisfies** (page already answers the intent), **Strengthened** (copy or metadata
improved in this release), **New** (no page answered a distinct, evidenced intent).

## Core pages

| Page | Primary intent and keywords | Verdict |
| --- | --- | --- |
| `/` | Name and role: Shabbir Ezzuddin, AI Engineer Dubai, Forward Deployed Engineer Dubai, available immediately | Strengthened (name in h1, 31 Dec) |
| `/about` | Who he is: Shabbir Ezzuddin AI Engineer, MCA graduate, certifications, Dubai | Strengthened (name label; no employment dates) |
| `/work` | Portfolio overview: AI Engineer portfolio, AI projects | Satisfies |
| `/contact` | Hire AI Engineer Dubai, contact, freelance and project enquiries | Satisfies |
| `/insights` | Articles hub | Satisfies |
| `/resume` | CV (PDF kept out of search: it shows employment dates) | Satisfies |

## Expertise cluster (hub pages for skill searches)

| Page | Keywords it owns | Evidence (case studies) | Verdict |
| --- | --- | --- | --- |
| `/expertise/agentic-ai-engineering` | Agentic AI Engineer Dubai, AI Agent Developer, Generative AI Engineer Dubai, LLM Engineer, RAG Developer, LangChain and LangGraph Developer, multi-agent systems | workflow-builder-assistant, buddyai-platform, iloveai, ingskills, nexadesk | Strengthened |
| `/expertise/forward-deployed-engineering` | Forward Deployed (AI) Engineer Dubai, AI Implementation Engineer, AI Solutions Consultant, Technical Solutions Engineer | dubai-operations-platform, jordan-valuation-engine, b2b-lead-intelligence | Strengthened |
| `/expertise/enterprise-automation` | AI Automation Engineer Dubai, Workflow Automation Developer, Business Process Automation, Intelligent Automation | rfq-purchase-order-automation, workflow-builder-assistant, dubai-operations-platform | Strengthened |
| `/expertise/ai-native-software-development` | Software Engineer Dubai, Full Stack Developer Dubai, Python Developer Dubai, Backend Developer, Next.js, React, FastAPI, REST APIs | nexadesk, stockpilot, iloveai, pulse, skybook | Strengthened (full-stack terms added here instead of a near-duplicate page) |
| `/expertise/data-analytics` | Data Analyst Dubai, Business Intelligence, SQL, Python Data Analyst, Power BI, data visualisation, certified data analyst | b2b-lead-intelligence, jordan-valuation-engine, loopr-finance-dashboard, llm-cost-optimisation; Google Data Analytics certificate | New |
| `/expertise/ai-integration` | AI Integration Developer, AI Solutions Engineer Dubai, LLM integration, AI chatbot developer, REST API integration | rfq-purchase-order-automation, furat, sse-event-centralisation, nexadesk | New |
| `/expertise/claude-code` | Claude Code Developer Dubai, Claude AI Developer, Anthropic Claude, AI-assisted development, context and prompt engineering | ingskills, workflow-builder-assistant; daily Claude Code workflow. No certification claimed | New |

## Case studies (industry and problem searches)

| Page | Keywords it owns | Verdict |
| --- | --- | --- |
| `/work/furat` | AI business automation, document AI, Telegram business assistant | Strengthened (metadata) |
| `/work/dubai-operations-platform` | AI for manufacturing Dubai, manufacturing workflow automation, approval workflows | Strengthened (metadata) |
| `/work/rfq-purchase-order-automation` | AI procurement automation, RFQ automation, AI quotation generation | Strengthened (metadata) |
| `/work/buddyai-platform` | LangGraph developer, agentic AI platform, AI chatbot | Strengthened (metadata) |
| `/work/nexadesk` | AI customer support automation, ticket triage, LangChain + FastAPI | Strengthened (metadata) |
| `/work/stockpilot` | AI-powered inventory management, procurement | Strengthened (metadata) |
| `/work/jordan-valuation-engine` | Real-estate AI, valuation modelling | Strengthened (metadata) |
| `/work/llm-cost-optimisation` | LLM cost optimisation (67% projected) | Strengthened (metadata) |
| `/work/sse-event-centralisation` | Real-time AI streaming | Strengthened (metadata) |
| `/work/workflow-builder-assistant` | AI workflow builder, no-code automation | Strengthened (metadata) |
| `/work/ingskills` | Agent skills, agentic engineering playbooks | Strengthened (metadata) |
| `/work/resume-evidence-reconciliation` | AI resume screening and verification | Strengthened (metadata) |
| `/work/loopr-finance-dashboard` | Financial analytics dashboard, data visualisation | Strengthened (metadata) |
| `/work/iloveai` | Multi-agent SaaS | Strengthened (metadata) |
| `/work/b2b-lead-intelligence` | Data pipeline, lead enrichment, Python pandas | Strengthened (metadata) |
| `/work/pulse-uptime-monitoring` | Uptime monitoring, .NET | Strengthened (metadata) |
| `/work/skybook-airline-reservation` | Flask reservation system | Strengthened (metadata) |
| `/work/parksecure` | Number plate recognition, OpenCV OCR | Strengthened (metadata) |
| `/work/learning-management-platform` | PHP learning platform | Strengthened (metadata) |
| `/work/portfolio-platform` | Technical SEO, website operations, AI search optimisation, Claude Code in practice | New (31 Dec) |

## Articles (informational searches)

| Page | Keywords it owns | Verdict |
| --- | --- | --- |
| `/insights/designing-ai-agents-for-enterprise-workflow-automation` | AI agents for workflow automation | Satisfies |
| `/insights/building-reliable-rag-systems-for-business-applications` | Enterprise RAG, RAG engineer | Satisfies |
| `/insights/reducing-llm-operating-costs` | LLM cost optimisation techniques | Satisfies |
| `/insights/ai-powered-rfq-to-purchase-order-automation` | RFQ automation, AI quotation generation | Satisfies |
| `/insights/forward-deployed-engineer-in-enterprise-ai` | Forward deployed engineer meaning | Satisfies |

## Reconsidered on 31 December (evidence, not assumption)

| Keyword | Evidence found | Where it is answered |
| --- | --- | --- |
| MCP / Model Context Protocol | Practical use: MCP servers (GitHub, Vercel, browser automation, docs search) inside daily Claude Code work. No repository implements an MCP server. | FAQ on `/expertise/claude-code`, worded as practical use |
| Claude Code, AI-assisted development | Public `CLAUDE.md` rulebook and CI checks in the Port1 repository; daily workflow | `/expertise/claude-code`, `/work/portfolio-platform` |
| Vibe coding | The term means accepting unreviewed AI code; the evidence shows the opposite | FAQ "Is this vibe coding?" on `/expertise/claude-code` |
| Technical SEO, AI search optimisation, GEO, AEO | This portfolio: structured data, IndexNow, llms.txt, pre-release and live SEO checks, measured Lighthouse gains | `/work/portfolio-platform` (own site only; no client SEO claimed) |
| Website operations | Release pipeline and live checks; Pulse uptime monitoring | `/work/portfolio-platform`, `/work/pulse-uptime-monitoring` |
| Claude certification | No certificate in the site records | Not claimed. Practical skill described instead |

## Still not targeted

| Keyword | Reason |
| --- | --- |
| MCP server developer | No published MCP server. Revisit when one exists. |
| Junior Software Engineer Dubai | Conflicts with the AI Engineer positioning. |
| SEMcorp as a discovery term | Brand collides with SEMCORP and Sembcorp; kept only as alternate site name. |

## Cross-linking rules

- Every expertise page links to the case studies that prove it, the articles that cite them and
  the related expertise pages; case studies and articles link back automatically.
- Name links ("Shabbir Ezzuddin") in bylines go to `/about`.
- Every expertise page, case study and article ends with the hire block: Dubai, availability,
  Contact, CV, GitHub, LinkedIn.
