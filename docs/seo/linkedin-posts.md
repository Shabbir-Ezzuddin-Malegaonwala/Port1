# LinkedIn post drafts and profile text

Prepared 31 December 2026. Drafts only: nothing here has been posted. Every figure comes from the
portfolio's own case studies and articles. Profile consistency and old-account cleanup live in
[external-presence.md](external-presence.md); this file replaces only its headline and About text.

Rules used in every draft:
- One portfolio link per post, so each post sends readers to the page that answers it.
- Projections and design targets are called that. No employment dates or durations, no grades.
- No client names beyond those on the site; enterprise platform work is described generically.
- At most three hashtags.

## Suggested order and cadence

Two posts a week, Tuesday and Thursday mornings Dubai time, over four weeks:

| Week | Tuesday | Thursday |
| --- | --- | --- |
| 1 | 8. Open to AI Engineer roles | 1. Agentic AI workflow builder |
| 2 | 4. RFQ-to-purchase order automation | 2. Reliable RAG |
| 3 | 3. LLM cost | 6. NexaDesk live demo |
| 4 | 5. Forward deployed engineer | 7. Data analytics pipeline |

Reply to every genuine comment within a day. Do not use engagement pods or paid boosts.

---

## 1. Agentic AI: from one sentence to a running workflow

A blank canvas stops most people before they build their first automation.

So I built an assistant that turns a plain-English description into a complete, valid, running
workflow. You describe what should happen. It picks from 10+ node types, adds the branching logic
and lays the result out so anyone can read it.

No code for the user to write. Minutes from an idea to a working workflow.

The model is the easy part. The work is in the guardrails: the assistant may only build what the
platform can actually run, and every step stays visible and editable.

How it works: https://semcorp.vercel.app/work/workflow-builder-assistant

#AgenticAI #Automation #GenerativeAI

## 2. Reliable RAG for business

Most RAG projects lose trust in the same place, and it is rarely the model.

Retrieval-augmented generation lets an assistant answer from a company's own knowledge. When it
gets an answer wrong, the cause is usually the sources or the search, not the prompt.

What I build into every RAG system:
- Clean sources before clever prompts.
- Every answer shows where it came from, so a person can check it.
- Retrieval and answers measured on real questions before launch.
- A useful fallback when the model is unavailable.

The full guide: https://semcorp.vercel.app/insights/building-reliable-rag-systems-for-business-applications

#RAG #LLM #GenerativeAI

## 3. Cutting LLM operating costs without cutting quality

AI bills grow quietly. Every new agent, longer prompt and extra tool call adds to the invoice, and
the invoice never says which decision caused it.

On an enterprise AI platform I traced the spend to the exact prompts and call paths behind it,
benchmarked four leading models on real traffic, and built a plan projecting a 67% cut in
operating cost.

The first saving was the simplest: 36% of the heavy-call cost came from calls that added nothing
for the user, and those were removed.

Rule I hold to: a projection stays a projection until production confirms it.

Method and numbers: https://semcorp.vercel.app/insights/reducing-llm-operating-costs

#LLM #AIEngineering #CostOptimisation

## 4. RFQ emails to purchase orders, with a person approving every quote

A maritime supply trader handled every request for quotation by hand: read the email, log it,
check stock, chase suppliers, price, approve, then draft purchase orders.

I designed a 55-step agentic AI workflow that does the reading, pricing and paperwork. A
classifier at the front routes four kinds of email. Each line is priced from stock, recent prices
or a live supplier reply. A wait gate pauses for suppliers without losing the thread.

The commercial decision stays with a person: 100% of quotes are approved before they reach the
customer. The design target is a quotation turnaround under 15 minutes.

The full case study: https://semcorp.vercel.app/insights/ai-powered-rfq-to-purchase-order-automation

#AgenticAI #ProcurementAutomation #Automation

## 5. What a forward deployed engineer actually does

Most enterprise AI projects do not fail because the model is weak. They fail in the gap between
what a business actually does and what the software assumes it does.

A forward deployed engineer works in that gap: inside the client's operation, owning the build
from the first conversation to production.

In practice that means:
- Start with the workflow as people run it, and automate the most expensive step first.
- Build into the tools the team already uses: its inbox, data and approval chain.
- Delivery ends when the system runs in production, not at the demo.

More, with UAE examples: https://semcorp.vercel.app/insights/forward-deployed-engineer-in-enterprise-ai

#ForwardDeployedEngineer #EnterpriseAI #AIEngineering

## 6. NexaDesk: an AI support desk you can try today

Support teams lose the first minutes of every ticket to sorting it.

NexaDesk reads each incoming ticket, sets its priority and category, and drafts the reply before
an agent opens it. It is multi-tenant from the ground up, so every organisation's conversations
stay private, and tickets are still created if the AI is offline.

Built with Next.js, FastAPI, LangChain and Llama 3.3 on Groq, with PostgreSQL underneath. It runs
as a public live demo.

Try it and read how it was built: https://semcorp.vercel.app/work/nexadesk

#AISupport #LLM #SaaS

## 7. Turning a messy lead list into a decision

A B2B sales team had a lead list nobody trusted.

I profiled all 51,532 rows, rebuilt them into a clean 92-column schema and enriched the data in
52 resumable, quality-checked batches, using Python, pandas and Playwright. The project ended with
a costed buy-versus-build recommendation on the fastest route to a complete dataset.

Data work is only finished when someone can make a decision with it.

How it was done: https://semcorp.vercel.app/work/b2b-lead-intelligence

(Once live, https://semcorp.vercel.app/expertise/data-analytics can replace this link.)

#DataAnalytics #Python #DataEngineering

## 8. Open to AI Engineer roles in Dubai, available immediately

I am open to full-time AI Engineer and Forward Deployed Engineer roles in Dubai, and available
immediately. I also take on new projects and consulting work.

What I build:
- Agentic AI and LLM applications, including RAG, that hold up in production.
- Enterprise automation that removes repetitive work, with people approving what matters.
- Full-stack products in Python, TypeScript, FastAPI and Next.js.

Recent work includes a 55-step RFQ-to-purchase order workflow, an LLM cost plan projecting a 67%
cut in operating cost, and NexaDesk, an AI support desk running as a live demo.

Case studies, articles and contact details: https://semcorp.vercel.app

If your team is hiring, or you know someone who is, a message or a share is appreciated.

#AIEngineer #Dubai #OpenToWork

---

## Profile text (main account)

### Headline (under 220 characters)

AI Engineer & Forward Deployed Engineer in Dubai | Agentic AI, LLMs & RAG | Enterprise AI Automation | Python, FastAPI, Next.js | Open to work, available immediately

### About

I build AI products and automation that remove repetitive work and give people their time back:
agentic AI and LLM applications, RAG systems, and enterprise automation that runs in production.

What that looks like in practice:
- A 55-step agentic workflow that turns RFQ emails into priced quotes and supplier purchase
  orders, with a person approving every quote.
- An LLM cost plan, built from real production traffic, projecting a 67% cut in an AI platform's
  operating cost.
- An assistant that turns a plain-English description into a complete, running automation
  workflow.
- Multi-tenant AI products such as NexaDesk (live demo) and StockPilot.

I work in Python, TypeScript, FastAPI, Next.js, LangChain, LangGraph and PostgreSQL, and use AI
coding agents such as Claude Code daily, with written project rules and code review.

Certifications: Google Data Analytics and IBM Generative AI Engineering (both via Coursera), and
I.T.Vedant's Master in Data Science & Analytics with AI. MCA, MIT World Peace University.

Based in Dubai, available immediately for full-time roles, projects and consulting.
Portfolio and case studies: https://semcorp.vercel.app

### Featured (in this order)

1. Portfolio: https://semcorp.vercel.app
2. RFQ-to-purchase order automation: https://semcorp.vercel.app/insights/ai-powered-rfq-to-purchase-order-automation
3. Reducing LLM operating costs: https://semcorp.vercel.app/insights/reducing-llm-operating-costs
4. NexaDesk live demo case study: https://semcorp.vercel.app/work/nexadesk
5. All articles: https://semcorp.vercel.app/insights

### Contact info

Website: https://semcorp.vercel.app, type "Portfolio".

### Experience entries

- Keep every date exactly as in your official employment records. Do not remove, shorten or
  change dates to hide them, and do not mark a past role as current.
- The current public snippet shows "Data Scientist @ Rubikon Labs" and "AI Engineer at Rubikon
  Labs". Make the title match your official title (the portfolio says Generative AI Engineer).
- Describe responsibilities generically; no client or platform internals.
- What logged-out visitors and search engines see is controlled in Settings → Visibility → Edit
  your public profile. LinkedIn changes the options there from time to time, so check which
  sections and details can be shown or hidden for public visitors.
