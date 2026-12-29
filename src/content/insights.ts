import type { Article } from "@/lib/types";

/**
 * Technical articles. Every figure must come from a case study and say whether
 * it was measured or projected; the `evidence` line makes that explicit.
 */
export const articles: Article[] = [
  {
    slug: "designing-ai-agents-for-enterprise-workflow-automation",
    title: "Designing AI agents for",
    accent: "enterprise workflow automation.",
    metaTitle: "Designing AI Agents for Enterprise Automation",
    metaDescription:
      "How to design AI agents that automate real enterprise workflows: narrow tools, visible graphs, human approval and graceful failure, from projects in Dubai.",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 8,
    cover: "workflow-builder-assistant",
    summary:
      "An AI agent that impresses in a demo and an agent a business can run every day are different products. The difference is not the model. It is the design around it: what the agent is allowed to do, where a person decides, and what happens when something fails.",
    takeaways: [
      "Give an agent a small set of actions the business can actually run, not open-ended freedom.",
      "Make the workflow a visible graph, so every step and branch can be reviewed and improved.",
      "Stop for a person wherever money, customers or compliance are on the line.",
      "Design the failure path first: the process must keep moving when the model is slow or offline.",
    ],
    sections: [
      {
        heading: "Start from the workflow, not the model",
        body: [
          "Enterprise automation fails most often before any code is written, when a team picks a model and then looks for something for it to do. The better order is the reverse. Trace the process as people actually run it, with its emails, spreadsheets, approvals and exceptions, and find the one step that costs the most time or money.",
          "On the RFQ-to-purchase-order project for a maritime supply trader, that step was obvious once the inbox was mapped: every request for quotation was read, logged, priced and chased by hand. The agent design followed from that map, not from a list of model features.",
        ],
      },
      {
        heading: "Constrain what the agent can do",
        body: [
          "An agent is only as reliable as the actions it is allowed to take. When the agentic workflow builder turns a plain-English request into an automation, it can only use node types the platform can run: triggers, actions, decisions, approvals and integrations. That constraint is what makes the output trustworthy. Every workflow it creates is one the business can use.",
          "The same rule applies to any enterprise AI agent. Define its tools narrowly, validate every output against a schema the system understands, and reject anything outside it before a person ever sees it.",
        ],
        points: [
          "A short list of tools, each with a clear input and output.",
          "Validation of every generated step before it runs.",
          "Plain-English messages when something needs changing, never raw errors.",
        ],
      },
      {
        heading: "Make the reasoning visible",
        body: [
          "Agent logic buried in nested conditionals is impossible to improve safely. In BuddyAI the agent is a LangGraph graph, so every step and branch is visible, and adding a capability becomes a design decision rather than a debugging session. The RFQ automation is a directed workflow of 55 steps with explicit loops, decisions and wait states.",
          "A visible graph also helps the people who own the process. Operations leads can read it, question it and sign it off, which matters more for adoption than any benchmark.",
        ],
      },
      {
        heading: "Put people where the risk is",
        body: [
          "Full autonomy is rarely the goal in enterprise work. In the RFQ system the agent reads every email, classifies it, extracts line items, checks stock and supplier prices and drafts the quote, but every priced quote stops for a person to approve the margin before it reaches the customer. The automation does the reading, matching and arithmetic. A person makes the commercial call.",
          "This is human-in-the-loop design as a product decision, not a safety afterthought. It keeps the speed of automation while leaving accountability where the business expects it.",
        ],
      },
      {
        heading: "Design for waiting and failure",
        body: [
          "Real workflows wait: for a supplier reply, an approval or a document. The RFQ agent sends each supplier inquiry with its own reference token, pauses the request, and resumes it the moment the matching reply lands or a time limit passes, so nothing is chased by hand.",
          "Failure needs the same care. In NexaDesk, tickets are still created when the AI service is offline; they simply arrive without an AI priority and category until it returns. The Hiring Intelligence engine produces its full report with no model provider at all. An enterprise agent should degrade to a slower process, never to a stopped one.",
        ],
      },
    ],
    evidence:
      "The 55-step workflow, four email routes and 10+ node types are counts from the delivered systems. The RFQ workflow was tested end to end with real Microsoft 365 email; its quotation turnaround of under 15 minutes is a design target for in-stock requests, not a production measurement.",
    studies: [
      "rfq-purchase-order-automation",
      "workflow-builder-assistant",
      "buddyai-platform",
      "nexadesk",
    ],
    expertise: ["agentic-ai-engineering", "enterprise-automation"],
    faq: [
      {
        q: "What is an AI agent in enterprise automation?",
        a: "A program that uses a language model to read inputs such as emails or documents, decide the next step and call a defined set of tools, inside a workflow the business controls. In practice it automates the reading, matching and drafting work around a process, while people keep the decisions that carry risk.",
      },
      {
        q: "Should an enterprise AI agent run fully autonomously?",
        a: "Usually not at first. The safer design automates everything up to a decision that affects money, customers or compliance, then stops for a person. Autonomy can grow step by step once the agent has a record the business trusts.",
      },
      {
        q: "Which frameworks do you use to build agents?",
        a: "LangGraph and LangChain for agent orchestration, FastAPI services around them, and enterprise workflow platforms where a client already runs one. The framework matters less than narrow tools, validation and a visible workflow.",
      },
    ],
  },
  {
    slug: "building-reliable-rag-systems-for-business-applications",
    title: "Building reliable RAG systems for",
    accent: "business applications.",
    metaTitle: "Building Reliable RAG Systems for Business",
    metaDescription:
      "Practical guidance on retrieval-augmented generation for business: clean sources, retrieval you can test, cited answers and evaluation before launch.",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 7,
    cover: "ingskills",
    summary:
      "Retrieval-augmented generation (RAG) lets a language model answer from a company's own knowledge instead of its training data. It is the most common way to build an AI assistant for staff or customers, and the most common place for an AI project to lose trust. Reliability comes from the parts around the model.",
    takeaways: [
      "Most RAG failures are retrieval failures: fix the sources and the search before the prompt.",
      "Every answer should show where it came from, so a person can check it.",
      "Measure retrieval and answers on real questions before launch, not after complaints.",
      "Keep the system useful when the model is unavailable.",
    ],
    sections: [
      {
        heading: "What RAG actually does",
        body: [
          "A RAG system has two jobs. First it retrieves: it turns a question into a search over a knowledge store, usually with embeddings in a vector database such as Qdrant, FAISS or ChromaDB, and returns the passages most likely to hold the answer. Then it generates: the model writes an answer using only those passages.",
          "When users say the AI made something up, the cause is often the first job. The right passage was never retrieved, so the model filled the gap. That is why RAG engineering is mostly retrieval engineering.",
        ],
      },
      {
        heading: "Get the sources right first",
        body: [
          "Retrieval can only return what the knowledge store holds. Before any embedding, decide which documents are authoritative, remove duplicates and outdated versions, and split content where its meaning changes rather than at a fixed character count. Each chunk should carry its source, title and date, so answers can cite it and stale material can be filtered out.",
        ],
        points: [
          "One authoritative version of each document.",
          "Chunks split by meaning, with source and date attached.",
          "A plan for updates, so the store does not drift from the business.",
        ],
      },
      {
        heading: "Make every answer checkable",
        body: [
          "A business answer needs a reference. The Hiring Intelligence engine I built is not a chat assistant, but it follows the rule every RAG system should: each verdict on a candidate's claim is computed from public evidence and cited back to its source. A recruiter can see exactly why a claim stands or falls.",
          "Apply the same rule to RAG answers. Show the passages used, link to the source document, and let the assistant say it does not know when retrieval finds nothing relevant. An honest 'not found' protects trust better than a fluent guess.",
        ],
      },
      {
        heading: "Test retrieval before you trust answers",
        body: [
          "Build a set of real questions with the passages that should answer them, and measure whether retrieval returns those passages near the top. Then review generated answers against the same set. This catches most problems while they are cheap to fix: missing documents, poor chunking, a weak embedding model or a prompt that ignores the context.",
          "Keep tracing on in production, so every answer can be traced back to the passages and prompt that produced it. When a user reports a bad answer, you want evidence, not a guess.",
        ],
      },
      {
        heading: "Design it into the product",
        body: [
          "In BuddyAI, retrieval from a Qdrant knowledge store is one capability of a LangGraph agent, next to web search and the conversation itself, inside a platform with accounts, history and billing. That is the realistic shape of RAG in a business product: one part of a larger system, with its own service boundary, so it can be improved without touching identity or payments.",
          "And plan for the model being slow or offline. The Hiring Intelligence engine has a mode that produces the full report with no AI provider; the model only improves the explanation. A RAG feature should fall back to search results or a clear message, never to a broken page.",
        ],
      },
    ],
    evidence:
      "This article describes engineering practice. The project details cited, Qdrant retrieval in BuddyAI and cited, offline-capable verdicts in Hiring Intelligence, are features of the delivered systems; no accuracy figures are claimed.",
    studies: [
      "buddyai-platform",
      "resume-evidence-reconciliation",
      "ingskills",
    ],
    expertise: ["agentic-ai-engineering", "ai-native-software-development"],
    faq: [
      {
        q: "What is a RAG system?",
        a: "Retrieval-augmented generation: a system that first searches a company's own documents for passages relevant to a question, then has a language model write the answer from those passages. It lets an AI assistant answer from current, private knowledge without retraining a model.",
      },
      {
        q: "Why does a RAG chatbot give wrong answers?",
        a: "Most often because retrieval returned the wrong passages, or none, and the model filled the gap. Duplicate or outdated sources, poor chunking and missing evaluation are the usual causes. Fixing sources and testing retrieval on real questions solves most of it.",
      },
      {
        q: "Which vector databases have you used?",
        a: "Qdrant, FAISS and ChromaDB, with embeddings chosen per project, and LangChain or LangGraph to orchestrate retrieval inside a larger agent.",
      },
    ],
  },
  {
    slug: "reducing-llm-operating-costs",
    title: "Reducing LLM operating costs",
    accent: "through intelligent optimisation.",
    metaTitle: "How to Reduce LLM Operating Costs",
    metaDescription:
      "How to cut LLM and AI platform costs without losing quality: attribute spend to prompts, benchmark on real traffic and remove low-value calls first.",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 7,
    cover: "llm-cost-optimisation",
    summary:
      "AI costs grow quietly. Every new agent, longer prompt and extra tool call adds to the bill, and the invoice says almost nothing about which decision caused it. On an enterprise AI platform I traced the spend to its sources and built a plan projecting a 67% cut in operating cost. Here is the method.",
    takeaways: [
      "Attribute cost to prompts and call paths before you change anything.",
      "Benchmark models on your own traffic, not on a pricing page.",
      "Remove calls that add nothing before you negotiate or switch models.",
      "Report projected savings as projections until production confirms them.",
    ],
    sections: [
      {
        heading: "Find out what is buying the least value",
        body: [
          "The useful question is not how much the platform spends. It is which part of the product buys the least value per token. To answer it, I mapped the platform's live AI traffic down to the prompt block and call path responsible for each dollar.",
          "That map changes the conversation. Instead of a monthly total, the team sees that a particular agent, prompt section or tool loop drives a large share of the bill, and can decide whether it is worth it.",
        ],
      },
      {
        heading: "Remove waste before you negotiate",
        body: [
          "The biggest single finding was not a cheaper model. Low-value acknowledgement calls, model calls that added nothing to what the user saw, were consuming up to 36% of a heavy conversation's cost. Removing them saves money with no change to the answer.",
          "This is where cost work should start, because no discount can recover money the product should never have spent.",
        ],
        points: [
          "Calls whose output the user never sees.",
          "Repeated context that could be cached or summarised.",
          "Tool loops that run more steps than the task needs.",
        ],
      },
      {
        heading: "Benchmark on real traffic",
        body: [
          "A pricing page tells you what a token costs, not what your product will spend. Reasoning tokens, longer outputs and real call patterns change the arithmetic. I benchmarked four leading models on identical real workloads, so the comparison reflected the actual product.",
          "Headline savings shrink under that test. The plan was built around the savings that survived it, which is why the 67% figure is defensible as a projection rather than a hope.",
        ],
      },
      {
        heading: "Turn findings into a roadmap",
        body: [
          "The output was a prioritised cost roadmap with the expected saving attached to every move, so the team could act on the cheapest, safest changes first. The general order that works is to remove waste, then route each task to the least expensive model that meets its quality bar, then trim prompts and context.",
          "Quality is part of the cost. A cheaper model that produces worse answers moves cost to support teams and churn. Every change in the plan was checked against the same answers on the same traffic.",
        ],
      },
    ],
    evidence:
      "The 67% reduction is a projection modelled on live production traffic, not a realised saving. The 36% is the measured share of a heavy conversation's cost that came from low-value acknowledgement calls, which were removed.",
    studies: ["llm-cost-optimisation", "sse-event-centralisation", "ingskills"],
    expertise: ["agentic-ai-engineering", "forward-deployed-engineering"],
    faq: [
      {
        q: "How can a company reduce its LLM costs?",
        a: "Attribute spend to the prompts and call paths that create it, remove calls that add no value, benchmark models on real traffic, route each task to the cheapest model that meets the quality bar, and trim repeated context. Waste removal usually comes first because it saves money with no quality trade-off.",
      },
      {
        q: "Is switching to a cheaper model the best way to cut AI costs?",
        a: "Rarely on its own. Pricing pages ignore reasoning tokens and real call patterns, and a weaker model can move cost into support and rework. Measure on your own traffic first, then switch only where quality holds.",
      },
      {
        q: "Was the 67% saving achieved?",
        a: "It is a projection, modelled on live production traffic and tested against real workloads. The removal of low-value calls, which accounted for up to 36% of a heavy conversation's cost, was a concrete change; the full figure depends on the roadmap being carried out.",
      },
    ],
  },
  {
    slug: "ai-powered-rfq-to-purchase-order-automation",
    title: "AI-powered RFQ-to-purchase order",
    accent: "automation.",
    metaTitle: "AI-Powered RFQ-to-Purchase Order Automation",
    metaDescription:
      "How an agentic AI workflow turns RFQ emails into priced quotes and supplier purchase orders, with a person approving every quote. A 55-step design.",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 8,
    cover: "rfq-purchase-order-automation",
    summary:
      "A maritime supply trader received every request for quotation by email and handled it by hand: read, log, check stock, chase suppliers, price, approve, then draft purchase orders. I designed a 55-step agentic AI workflow that does the reading, pricing and paperwork, and leaves the commercial decision with a person.",
    takeaways: [
      "One workflow with a classifier at the front handles every kind of email.",
      "Price each line from the cheapest reliable source: stock, recent prices or a live supplier inquiry.",
      "A wait gate lets the workflow pause for suppliers without losing the thread.",
      "Every quote stops for human approval before it reaches the customer.",
    ],
    sections: [
      {
        heading: "The process before automation",
        body: [
          "A trader sits between vessel operators who need parts and consumables and the suppliers who carry them. Quotes took hours or days, requests slipped through the inbox, and nobody could see where a deal stood. The business needed a system that understands an email the moment it lands and still keeps a person in control of every quote.",
        ],
      },
      {
        heading: "One workflow, four routes",
        body: [
          "The business described two processes: answer the RFQ, then fulfil the order. Running them as one workflow with an AI classifier at the front means every message in the shared Microsoft 365 inbox takes the right route: a new RFQ, an order confirmation, a supplier response or other mail.",
          "That single design choice is what lets a supplier's reply wake the exact quote that was waiting for it.",
        ],
        points: [
          "New RFQ: extract every line item and match the customer.",
          "Supplier response: match the reply to its paused request by reference.",
          "Order confirmation: validate the accepted quote and raise purchase orders.",
          "Other mail: leave it for a person.",
        ],
      },
      {
        heading: "Pricing every line",
        body: [
          "For each request the workflow decides between three pricing paths: quote straight from warehouse stock, quote from a recent supplier price, or send a supplier inquiry and wait. This is where a trader makes or loses money, so the logic is explicit and every price carries its source.",
        ],
      },
      {
        heading: "Waiting without losing the thread",
        body: [
          "Supplier prices can take hours. Each inquiry carries its own reference token. The request pauses at an event-driven wait gate and resumes the moment the matching reply lands, or after a set time limit, with the supplier's prices stored against the right lines.",
          "Actions are idempotent and document numbering is concurrency-safe, so a retried step never creates a duplicate quote or purchase order.",
        ],
      },
      {
        heading: "People approve, the system prepares",
        body: [
          "Every priced quote, with its margin, stops for a person to approve or reject. Once the customer confirms, the workflow groups the accepted lines by supplier and issues one numbered purchase order document per supplier, plus an acknowledgement to the customer. Every request moves through clear statuses from received to fulfilled, with each change recorded in an audit trail.",
        ],
      },
    ],
    evidence:
      "The 55 steps and four routes are counts from the delivered workflow, which was tested end to end across all four routes with real emails sent and received through Microsoft 365. The under-15-minute quotation turnaround for in-stock requests is a design target, not a production measurement.",
    studies: [
      "rfq-purchase-order-automation",
      "dubai-operations-platform",
      "workflow-builder-assistant",
    ],
    expertise: ["enterprise-automation", "forward-deployed-engineering"],
    faq: [
      {
        q: "Can AI automate RFQ and purchase order processing?",
        a: "Yes. An AI workflow can classify incoming emails, extract requested items, price them from stock, price history or supplier inquiries, draft the quotation and, after approval and customer confirmation, issue supplier purchase orders. A person should still approve each quote and its margin.",
      },
      {
        q: "How does the system handle slow supplier replies?",
        a: "Each supplier inquiry carries a reference token. The request pauses at a wait gate and resumes automatically when the matching reply arrives or a time limit passes, so nothing has to be chased by hand.",
      },
      {
        q: "Which systems did it integrate with?",
        a: "Microsoft 365 email through Microsoft Graph webhooks, PostgreSQL for requests, prices and audit events, and PDF generation for quotations and purchase orders, all on an enterprise agentic AI workflow platform.",
      },
    ],
  },
  {
    slug: "forward-deployed-engineer-in-enterprise-ai",
    title: "The role of a forward deployed engineer in",
    accent: "enterprise AI.",
    metaTitle: "What a Forward Deployed Engineer Does in AI",
    metaDescription:
      "What a forward deployed engineer does in enterprise AI implementation, how the role differs from consulting and solutions engineering, with UAE examples.",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 7,
    cover: "dubai-operations-platform",
    summary:
      "Most enterprise AI projects do not fail because the model is weak. They fail in the gap between what a business actually does and what the software assumes it does. A forward deployed engineer works in that gap: inside the client's operation, owning the build from the first conversation to production.",
    takeaways: [
      "The role combines scoping, engineering and delivery for one customer's reality.",
      "Start with the workflow as people run it, and automate the most expensive step first.",
      "Build into the tools the team already uses: its inbox, data and approval chain.",
      "Delivery ends when the system runs in production, not at the demo.",
    ],
    sections: [
      {
        heading: "Where the role sits",
        body: [
          "A consultant writes the recommendation. A product team builds for many customers at once. A solutions engineer often supports the sale. A forward deployed engineer takes one customer's reality, its email threads, spreadsheets, approvals and edge cases, and turns it into a system that fits, then stays until it runs.",
          "For enterprise AI this matters more than for most software, because the value of an AI system depends on the data, exceptions and decisions specific to that business.",
        ],
      },
      {
        heading: "Map the real workflow",
        body: [
          "Before any design, trace the process as people actually run it. The Dubai Operations Platform, built for a fabrication business, started from nine roles and every handoff between them, from order to billing. The approval gates and audit trail in the final system exist because that map showed where work stalled and where mistakes were costly.",
        ],
      },
      {
        heading: "Build in the client's world",
        body: [
          "The system has to fit the tools a team already uses. The RFQ automation works from the trader's own Microsoft 365 inbox, stock and pricing history. The B2B lead project profiled and rebuilt a 51,532-row lead list and ended in a costed buy-versus-build recommendation, because the decision the client faced was commercial, not technical.",
        ],
        points: [
          "Integrate with existing email, data and approval chains.",
          "Show the evidence behind every recommendation.",
          "Deliver a decision the business can act on, not a spreadsheet.",
        ],
      },
      {
        heading: "Make decisions defensible",
        body: [
          "Leaders need to see why. The valuation intelligence platform built for a Jordanian real-estate developer shows the comparable evidence behind its launch-price recommendation, with a full audit trail, so the board can question the number instead of trusting it.",
        ],
      },
      {
        heading: "Stay through production",
        body: [
          "The job is not done at the demo. On an enterprise AI platform, I moved four live AI experiences onto one real-time streaming layer without a single interrupted conversation. That kind of change only happens when the engineer who designed it is also accountable for how it runs.",
          "AI coding agents such as Claude Code make this model faster: one engineer can scope with the client in the morning and ship working, reviewed software the same week. The judgement about what to build still has to come from time spent inside the business.",
        ],
      },
    ],
    evidence:
      "The nine roles, the 51,532-row list and the four upgraded AI experiences are facts from the delivered projects. The zero interrupted conversations refers to the live migration of the streaming layer in production.",
    studies: [
      "dubai-operations-platform",
      "rfq-purchase-order-automation",
      "jordan-valuation-engine",
      "b2b-lead-intelligence",
      "sse-event-centralisation",
    ],
    expertise: ["forward-deployed-engineering", "enterprise-automation"],
    faq: [
      {
        q: "What does a forward deployed engineer do in AI?",
        a: "Works inside a customer's operation to understand how the work really happens, then designs, builds and ships the AI and software that improves it, integrated with the customer's systems, and stays accountable until it runs in production.",
      },
      {
        q: "How is a forward deployed engineer different from a solutions engineer?",
        a: "A solutions engineer usually supports the sale and the technical fit. A forward deployed engineer owns the build itself: the code, the integration and the result after go-live, for one customer at a time.",
      },
      {
        q: "Are forward deployed engineer roles available in the UAE?",
        a: "Yes, AI companies and enterprises in Dubai and the wider UAE increasingly hire engineers who can work on site with operations teams. I am based in Dubai and work on site or remotely.",
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

/** Articles that cite a case study, for links back from its page. */
export function articlesFor(studySlug: string) {
  return articles.filter((a) => a.studies.includes(studySlug));
}

/** Articles that support an expertise page. */
export function articlesForExpertise(slug: string) {
  return articles.filter((a) => a.expertise.includes(slug));
}
