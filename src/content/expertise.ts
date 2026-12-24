import type { Expertise } from "@/lib/types";

/**
 * One page per discipline. Every claim here has to be backed by a case study
 * in `studies` or by the career entry; nothing is stated that the work does
 * not show.
 */
export const expertise: Expertise[] = [
  {
    slug: "agentic-ai-engineering",
    label: "Agentic and generative AI",
    metaTitle: "Agentic AI and Generative AI Engineer, Dubai",
    metaDescription:
      "Agentic AI and generative AI engineering in Dubai: LLM applications, AI agents, RAG and multi-agent products built for production, with case studies.",
    updated: "2026-12-24",
    title: "Agentic and generative AI,",
    accent: "built for production.",
    intro:
      "I design and build LLM applications and AI agents: assistants that use tools, workflows that reason over email and documents, and multi-agent products that return a decision instead of a paragraph. The work is judged on whether it answers correctly, cheaply and consistently once real users arrive.",
    explained: [
      "Generative AI is a model producing language, images or structured data. Agentic AI is what happens when that model is given tools, memory and a goal: it plans, calls other systems, checks its own output and hands the work to a person when it should. Most of the value, and most of the risk, sits in that second step.",
      "My part is the engineering around the model: orchestration, retrieval (RAG), guardrails, cost control and the delivery layer that streams answers to users. A demo needs a prompt. A product needs every one of those parts to hold up under real demand.",
    ],
    approach: [
      {
        title: "Start from the decision",
        body: "Every agent is built around the task it must complete and judged against it. That keeps the scope honest and makes success something you can measure.",
      },
      {
        title: "Keep the numbers out of the model",
        body: "Where an answer depends on figures, the model reasons and ordinary code calculates. iLoveAI's agents write no numbers themselves, and every result carries a full trace.",
      },
      {
        title: "Put a person where it matters",
        body: "High-stakes steps stay with people. The RFQ workflow prices and drafts every quotation automatically, and a person approves each one before it goes to the customer.",
      },
      {
        title: "Engineer the cost from day one",
        body: "Model choice, prompt size and call paths decide the bill. Tracing spend to the prompts that create it produced a plan projecting a 67% cut in AI operating cost without losing quality.",
      },
    ],
    applications: [
      "AI assistants that answer customers and staff from your own knowledge, with retrieval and conversation history.",
      "Agents that read inboxes and documents, recognise what arrived and act on it inside your systems.",
      "Plain-English automation: describe the workflow and get a working one on the canvas.",
      "Multi-agent products where each agent owns one job and every result is explained.",
      "Cost and reliability reviews for LLM features already in production.",
    ],
    studies: [
      "rfq-purchase-order-automation",
      "iloveai",
      "workflow-builder-assistant",
      "buddyai-platform",
      "llm-cost-optimisation",
      "resume-evidence-reconciliation",
    ],
  },
  {
    slug: "forward-deployed-engineering",
    label: "Forward deployed engineering",
    metaTitle: "Forward Deployed Engineer in Dubai, UAE",
    metaDescription:
      "Forward deployed engineering in Dubai: working inside a client's operation to turn real requirements into AI and software that runs in production.",
    updated: "2026-12-24",
    title: "Forward deployed engineering,",
    accent: "inside the business.",
    intro:
      "A forward deployed engineer works where the problem lives. I sit with the people who run the process, learn how the work really flows, ship the AI and software that changes it, and stay until it runs in production.",
    explained: [
      "The role sits between consulting and product engineering. A consultant writes the recommendation; a product team builds for many customers at once. A forward deployed engineer takes one customer's reality, its email threads, spreadsheets, approvals and edge cases, and turns it into a system that fits.",
      "So the job is as much listening and scoping as it is code. The fastest route to a result is usually finding the one step that costs the business the most time or money, and automating that first.",
    ],
    approach: [
      {
        title: "Map the real workflow",
        body: "Before any design, I trace the process as people actually run it, exceptions included. The Dubai Operations Platform started from nine roles and every handoff between them.",
      },
      {
        title: "Build in the client's world",
        body: "The system has to fit the tools a team already uses: its inbox, its data, its approval chain. The RFQ automation works from the trader's own email, stock and pricing history.",
      },
      {
        title: "Make the decision defensible",
        body: "Leaders need to see why. The valuation engine for a Jordanian developer shows the comparable evidence behind its launch-price recommendation, with a full audit trail.",
      },
      {
        title: "Stay through production",
        body: "Delivery ends when it runs live. Moving four AI experiences onto one real-time delivery layer happened without a single interrupted conversation.",
      },
    ],
    applications: [
      "Order-to-billing and approval workflows for operations teams with many roles.",
      "Procurement and quotation automation that starts from the email a team already receives.",
      "Market, pricing and valuation intelligence for decisions that go to a board.",
      "Data clean-up and enrichment that ends in a costed recommendation, not a spreadsheet.",
      "Upgrades to live AI platforms that users never notice.",
    ],
    studies: [
      "dubai-operations-platform",
      "rfq-purchase-order-automation",
      "jordan-valuation-engine",
      "b2b-lead-intelligence",
      "sse-event-centralisation",
      "llm-cost-optimisation",
    ],
  },
  {
    slug: "enterprise-automation",
    label: "Enterprise AI automation",
    metaTitle: "Enterprise AI Automation Engineer, Dubai",
    metaDescription:
      "Enterprise AI automation in Dubai: workflow automation, document and email intelligence, approvals and audit trails that take repetitive work off teams.",
    updated: "2026-12-24",
    title: "Enterprise automation",
    accent: "that removes the busywork.",
    intro:
      "Most teams lose hours to the same steps: copying data between systems, chasing approvals, reading documents and typing them in again. I build AI automation that does those steps reliably, keeps people in charge of the decisions, and records everything it did.",
    explained: [
      "Enterprise automation is not one tool. It combines AI that understands unstructured input, such as emails, invoices, voice notes and photos, with workflow software that moves the result through the right people and systems.",
      "The engineering that matters is the unglamorous part: approval gates, role-based access, audit trails, retries and clear failure handling. That is what lets a business trust an automated process with real money and real customers.",
    ],
    approach: [
      {
        title: "Automate the costly step first",
        body: "Find the step where time and errors pile up, automate it end to end, and grow from there. Each stage pays for the next.",
      },
      {
        title: "Understand messy input",
        body: "Document, email and voice intelligence turn what people already send into clean records. FURAT turns a photo of a paper invoice into a business record in seconds.",
      },
      {
        title: "Keep approvals and a record",
        body: "Every automated step leaves a trace, and the decisions that carry risk stay with a person. Automation people can audit is automation people keep using.",
      },
      {
        title: "Design for roles",
        body: "Real organisations have many roles with different rights. Platforms are built around who approves, who sees what and who acts next.",
      },
    ],
    applications: [
      "RFQ, quotation and purchase-order automation.",
      "Order-to-billing workflows with approval gates.",
      "Invoice, expense and inventory capture from a chat message, a photo or a voice note.",
      "Support tickets triaged on arrival, with the reply drafted before an agent opens them.",
      "Reorder recommendations that explain what to buy and why.",
    ],
    studies: [
      "rfq-purchase-order-automation",
      "dubai-operations-platform",
      "furat",
      "nexadesk",
      "stockpilot",
      "workflow-builder-assistant",
    ],
  },
  {
    slug: "ai-native-software-development",
    label: "AI-native software development",
    metaTitle: "AI-Native Software Developer in Dubai",
    metaDescription:
      "AI-native software development in Dubai: full-stack products built with AI coding agents, with AI features designed in from the first line of code.",
    updated: "2026-12-24",
    title: "AI-native software,",
    accent: "from the first line.",
    intro:
      "AI-native development means two things. AI is part of how the software gets built, with coding agents working under clear engineering rules. And AI is part of what the software does, designed in from the start instead of added at the end.",
    explained: [
      "I build full-stack products end to end: data model, APIs, interface and deployment, in Python, TypeScript, FastAPI, Next.js and PostgreSQL. AI coding agents such as Claude Code speed up the work, while code review and quality gates keep the standard where a business needs it.",
      "The judgment is captured for reuse. InGSkills is a library of 100+ engineering playbooks for agentic AI platforms, and the same work produced an autonomous AI software-engineering agent and the skill-authoring framework behind it.",
    ],
    approach: [
      {
        title: "Rules before speed",
        body: "Coding agents are fast and literal. Clear standards for structure, naming and review are what make that speed safe to ship.",
      },
      {
        title: "AI in the core",
        body: "Triage, recommendations and streamed answers are designed together with the data model, so they are dependable rather than bolted on.",
      },
      {
        title: "Isolated from the first table",
        body: "In multi-tenant products every organisation's data is kept apart from day one, which costs far less than adding it later.",
      },
      {
        title: "Live early",
        body: "Products reach a real deployment early, so feedback comes from use rather than from slides.",
      },
    ],
    applications: [
      "New SaaS products with AI features at the core.",
      "Internal tools, monitors and dashboards for operations and finance teams.",
      "Reusable engineering playbooks that make every next build faster.",
      "Adding AI features and real-time delivery to an existing product.",
    ],
    studies: [
      "ingskills",
      "nexadesk",
      "stockpilot",
      "buddyai-platform",
      "pulse-uptime-monitoring",
      "loopr-finance-dashboard",
    ],
  },
];

export function getExpertise(slug: string): Expertise | undefined {
  return expertise.find((e) => e.slug === slug);
}

/** The disciplines a case study is evidence for, for links back from it. */
export function expertiseFor(studySlug: string): Expertise[] {
  return expertise.filter((e) => e.studies.includes(studySlug));
}
