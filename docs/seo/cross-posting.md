# Cross-posting the Insights articles

Prepared 31 December 2026. These are owner actions: nothing has been published. Profile
consistency and the wider backlink list are in [external-presence.md](external-presence.md).

Why: republishing on developer platforms reaches readers who would never search for the
portfolio, and each copy links back. Setting the canonical URL to the portfolio page tells search
engines the portfolio is the original, so the copies do not compete with it.

Ground rules:
- Always set the canonical URL to the portfolio article. Publish on the portfolio first (done).
- Copy the article text as it is on the site, including the "About the figures" note, so
  projections and design targets stay labelled.
- No purchased links, link exchanges, engagement pods or fake reactions.
- Wait a few days after Google indexes the portfolio article before cross-posting.

## How to set the canonical URL

**dev.to:** create a post, switch to the Markdown editor and put the front matter below at the
top. `canonical_url` makes dev.to output a canonical tag pointing to the portfolio. Alternatively,
Settings → Extensions → "Publishing to DEV from RSS" can import posts with the canonical set
automatically, if an RSS feed is added later.

**Hashnode:** in the draft editor open the article settings (the gear icon) and turn on "Are you
republishing?" (sometimes labelled "Originally published at"). Paste the portfolio URL; Hashnode
then sets it as canonical.

**Medium:** use "Import a story" (profile menu → Stories → Import a story) and paste the
portfolio URL. Medium copies the text and sets the canonical link to the original automatically.
Check the imported formatting before publishing.

## Ready front matter, one per article

Tags are limited to four (dev.to's maximum). Cover suggestion: use the article's cover image from
the portfolio page (right-click → copy image address), or upload the same image.

### 1. Designing AI agents for enterprise workflow automation

```yaml
---
title: Designing AI Agents for Enterprise Workflow Automation
published: true
tags: ai, agents, automation, llm
canonical_url: https://semcorp.vercel.app/insights/designing-ai-agents-for-enterprise-workflow-automation
cover_image: <cover image URL from the portfolio article>
---
```

Intro:
> An AI agent that impresses in a demo and one a business can run every day are different
> products. The difference is the design around the model: narrow actions, a visible workflow,
> human approval and a failure path. Originally published on my portfolio:
> https://semcorp.vercel.app/insights/designing-ai-agents-for-enterprise-workflow-automation

### 2. Building reliable RAG systems for business applications

```yaml
---
title: Building Reliable RAG Systems for Business Applications
published: true
tags: rag, llm, ai, python
canonical_url: https://semcorp.vercel.app/insights/building-reliable-rag-systems-for-business-applications
cover_image: <cover image URL from the portfolio article>
---
```

Intro:
> Most RAG failures are retrieval failures, not model failures. This guide covers clean sources,
> retrieval you can test, cited answers and evaluation before launch. Originally published on my
> portfolio: https://semcorp.vercel.app/insights/building-reliable-rag-systems-for-business-applications

### 3. Reducing LLM operating costs through intelligent optimisation

```yaml
---
title: How to Reduce LLM Operating Costs Without Losing Quality
published: true
tags: llm, ai, optimization, cloud
canonical_url: https://semcorp.vercel.app/insights/reducing-llm-operating-costs
cover_image: <cover image URL from the portfolio article>
---
```

Intro:
> AI costs grow quietly, and the invoice never says which decision caused them. Here is the method
> I used to trace an enterprise AI platform's spend to its prompts and call paths, and build a plan
> projecting a 67% cut in operating cost. Originally published on my portfolio:
> https://semcorp.vercel.app/insights/reducing-llm-operating-costs

### 4. AI-powered RFQ-to-purchase order automation

```yaml
---
title: AI-Powered RFQ-to-Purchase Order Automation
published: true
tags: ai, automation, agents, workflow
canonical_url: https://semcorp.vercel.app/insights/ai-powered-rfq-to-purchase-order-automation
cover_image: <cover image URL from the portfolio article>
---
```

Intro:
> How a 55-step agentic AI workflow turns RFQ emails into priced quotes and supplier purchase
> orders, with a person approving every quote. The design target is a quotation turnaround under
> 15 minutes. Originally published on my portfolio:
> https://semcorp.vercel.app/insights/ai-powered-rfq-to-purchase-order-automation

### 5. The role of a forward deployed engineer in enterprise AI

```yaml
---
title: What a Forward Deployed Engineer Does in Enterprise AI
published: true
tags: ai, career, engineering, enterprise
canonical_url: https://semcorp.vercel.app/insights/forward-deployed-engineer-in-enterprise-ai
cover_image: <cover image URL from the portfolio article>
---
```

Intro:
> Enterprise AI projects rarely fail because the model is weak. They fail in the gap between how a
> business works and what the software assumes. This is what a forward deployed engineer does in
> that gap, with UAE examples. Originally published on my portfolio:
> https://semcorp.vercel.app/insights/forward-deployed-engineer-in-enterprise-ai

## After publishing

1. Open each copy, view the page source and confirm `<link rel="canonical">` points to the
   portfolio URL.
2. Add the copy's URL to the dated entry in [progress.md](progress.md) so referral traffic can be
   tracked.
3. Share the LinkedIn post for that article (drafts in [linkedin-posts.md](linkedin-posts.md))
   linking to the portfolio, not to the copy.
