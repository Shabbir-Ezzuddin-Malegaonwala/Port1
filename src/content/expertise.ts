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
    metaTitle: "Agentic and Generative AI Engineer, Dubai",
    metaDescription:
      "Agentic AI engineer in Dubai: AI agents, LLM applications, RAG and multi-agent products built with LangChain and LangGraph for production use.",
    updated: "2026-12-31",
    title: "Agentic and generative AI,",
    accent: "built for production.",
    intro:
      "As an agentic AI engineer, I design and build LLM applications and AI agents: assistants that use tools, workflows that reason over email and documents, and multi-agent products that return a decision instead of a paragraph. The work is judged on whether it answers correctly, cheaply and consistently once real users arrive.",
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
    faq: [
      {
        q: "What is the difference between generative AI and agentic AI?",
        a: "Generative AI produces content: text, images or structured data. Agentic AI gives that model tools, memory and a goal, so it can plan, call other systems, check its own work and hand over to a person. Most business value comes from the agentic step, and so does most of the engineering.",
      },
      {
        q: "Which models and frameworks do you work with?",
        a: "Claude, Llama and other leading models, chosen per task on cost and quality. Orchestration with LangChain and LangGraph, retrieval with embeddings and vector databases such as FAISS and ChromaDB, and evaluation and tracing so behaviour can be measured, not guessed.",
      },
      {
        q: "How do you keep AI agents reliable in production?",
        a: "By limiting what the model decides. Calculations run in ordinary code, outputs are checked before they are used, every result keeps a trace, and decisions with real risk wait for a person to approve them.",
      },
      {
        q: "Can you reduce the cost of an AI feature we already run?",
        a: "Yes. The method is to trace spend to the exact prompts and call paths creating it, remove calls that add nothing for the user, and match each job to the right model. On one enterprise platform that produced a plan projecting a 67% cut in AI operating cost.",
      },
      {
        q: "Do you build RAG systems?",
        a: "Yes. Retrieval-augmented generation grounds an answer in your own documents instead of the model's memory. BuddyAI's LangGraph agent retrieves from a Qdrant vector store, and my RAG work uses embeddings with FAISS and ChromaDB, with evaluation so answer quality is measured rather than assumed.",
      },
      {
        q: "Can you build multi-agent systems?",
        a: "Yes, when the work splits into distinct jobs. iLoveAI runs five specialised agents in one platform, each owning one task, with numbers calculated in code and every result explained.",
      },
    ],
  },
  {
    slug: "ai-integration",
    label: "AI integration",
    metaTitle: "AI Integration Developer in Dubai",
    metaDescription:
      "AI integration developer in Dubai: LLMs connected to email, chat, databases and web apps through APIs, webhooks and streaming, so AI acts on real business data.",
    updated: "2026-12-31",
    title: "AI integration,",
    accent: "inside the systems you run.",
    intro:
      "An AI model is only useful once it is connected to the places where work happens: the inbox, the chat app, the database, the approval chain and the interface people already use. I integrate LLMs into those systems through APIs, webhooks and streaming, so answers arrive where they are needed and act on real data.",
    explained: [
      "AI integration is the work between a capable model and a working business process. It decides how events reach the model, such as a new email, a chat message or a support ticket, what context the model is given, how its output is checked, and how the result is written back into the systems a team relies on.",
      "Most failures happen at those seams, not in the model. Messages arrive twice, suppliers reply days later, output comes back in the wrong shape, and a slow answer feels broken. Reliable integration handles each of these on purpose: idempotent actions, reference matching, validated output and streamed delivery.",
    ],
    approach: [
      {
        title: "Start from the event",
        body: "Integration begins where the work arrives. The RFQ automation listens to a Microsoft 365 inbox through Microsoft Graph webhooks and routes every email the moment it lands.",
      },
      {
        title: "Give the model the right context",
        body: "Quotations are priced from the trader's own stock and recent supplier prices, and support replies are drafted from the full ticket, so answers rest on the business's data rather than the model's guesses.",
      },
      {
        title: "Check the output before it acts",
        body: "Output is validated against what the receiving system expects. The workflow assistant only produces automations the platform can run, built from 10+ node types with every branch resolved.",
      },
      {
        title: "Deliver in real time",
        body: "People should see an answer as it forms. One streaming delivery layer now serves four AI experiences, upgraded with zero interrupted conversations.",
      },
    ],
    applications: [
      "LLMs connected to a shared inbox, classifying and acting on every email.",
      "AI assistants and chatbots inside Telegram, support desks and web apps.",
      "AI services behind REST APIs that an existing product can call.",
      "Streamed AI answers in web interfaces, without a loading screen.",
      "Plain-English requests turned into runnable automations on an existing platform.",
    ],
    studies: [
      "rfq-purchase-order-automation",
      "nexadesk",
      "furat",
      "sse-event-centralisation",
      "workflow-builder-assistant",
      "stockpilot",
    ],
    faq: [
      {
        q: "What does an AI integration developer do?",
        a: "Connects AI models to the software a business already runs: the inbox, chat channels, databases and applications. The work covers how events reach the model, the context it receives, how its output is checked and how results are written back, so AI becomes part of a process rather than a separate tool.",
      },
      {
        q: "Can you add AI to our existing software?",
        a: "Yes. A common pattern is a separate AI service behind an API. In NexaDesk the AI runs as a FastAPI service built with LangChain, which the main application calls to triage tickets and stream reply drafts, and StockPilot uses the same pattern for procurement recommendations streamed to the browser.",
      },
      {
        q: "Do you build AI chatbots?",
        a: "Yes, when a conversation is the right interface. FURAT runs a small business from one Telegram chat, taking photos, voice notes and plain text and returning finished records, and NexaDesk drafts support replies inside the agent's own workspace.",
      },
      {
        q: "How do you stop an integration from duplicating or losing work?",
        a: "Actions are idempotent, so a repeated event cannot create a second order. Supplier replies carry a reference token that matches each answer to the exact paused request, and every request moves through recorded statuses from received to fulfilled.",
      },
      {
        q: "Which models and services do you integrate?",
        a: "Llama 3.3 70B on Groq in NexaDesk, Groq in StockPilot and Claude on an enterprise agentic platform, chosen per task on cost and quality, plus Microsoft Graph for email and Telegram for chat.",
      },
    ],
  },
  {
    slug: "forward-deployed-engineering",
    label: "Forward deployed engineering",
    metaTitle: "Forward Deployed Engineer in Dubai, UAE",
    metaDescription:
      "Forward deployed AI engineer in Dubai: working inside a client's operation as an AI implementation engineer, turning real requirements into production AI.",
    updated: "2026-12-31",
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
    faq: [
      {
        q: "What does a forward deployed engineer do?",
        a: "Works inside a customer's operation to understand how the work really happens, then designs, builds and ships the AI and software that improves it, and stays until it runs in production. It combines scoping, engineering and delivery in one role.",
      },
      {
        q: "How is it different from a consultant or a solutions engineer?",
        a: "An AI solutions consultant usually hands over a recommendation, and a technical solutions engineer often supports the sale. A forward deployed engineer owns the build itself: the code, the integration with the customer's systems and the result after go-live. In practice the role is an AI implementation engineer who also scopes the work.",
      },
      {
        q: "Where do you start with a new client?",
        a: "With the workflow as people actually run it, exceptions included, and the one step that costs the most time or money. Automating that step first shows value early and earns the trust needed for the rest.",
      },
      {
        q: "Can you work on site with a team in Dubai?",
        a: "Yes. I am based in Dubai and open to full-time roles as well as project and consulting work, so sitting with a UAE team where the work happens is straightforward.",
      },
    ],
  },
  {
    slug: "enterprise-automation",
    label: "Enterprise AI automation",
    metaTitle: "AI Automation Engineer in Dubai",
    metaDescription:
      "AI automation engineer in Dubai: workflow and business process automation, document and email intelligence, approvals and audit trails for enterprise teams.",
    updated: "2026-12-31",
    title: "Enterprise automation",
    accent: "that removes the busywork.",
    intro:
      "Most teams lose hours to the same steps: copying data between systems, chasing approvals, reading documents and typing them in again. As an AI automation engineer, I build intelligent automation that does those steps reliably, keeps people in charge of the decisions, and records everything it did.",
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
    faq: [
      {
        q: "Which processes are worth automating first?",
        a: "The ones that repeat often, follow recognisable rules and cost real time when done by hand: reading and keying in documents, preparing quotations, routing approvals and chasing status updates. One well-chosen process usually pays for the next.",
      },
      {
        q: "Does automation remove our team's control over decisions?",
        a: "No. Automation prepares the work and people keep the decisions that carry risk. In the RFQ workflow every quotation is priced and drafted automatically, and a person approves each one before it reaches the customer.",
      },
      {
        q: "Can it work with the email, chat and data we already use?",
        a: "That is the starting point. The RFQ automation works from incoming email and the trader's own stock and pricing history, and FURAT runs a small business from a Telegram chat. The automation fits the team's tools, not the other way round.",
      },
      {
        q: "How is an automated process audited?",
        a: "Every step records what it received, what it decided and who approved it. Role-based access controls who can see and change what, so an operations lead can answer what happened and why at any time.",
      },
      {
        q: "Do you build workflow automation on a platform or as custom software?",
        a: "Both, depending on the process. The RFQ automation is a 55-step workflow on an enterprise agentic platform, the workflow assistant builds automations on a visual canvas from a plain-English request, and the Dubai Operations Platform is custom software for an order-to-billing process with nine roles.",
      },
    ],
  },
  {
    slug: "ai-native-software-development",
    label: "AI-native software development",
    metaTitle: "AI-Native Software Developer in Dubai",
    metaDescription:
      "Software engineer and full-stack developer in Dubai building AI-native products with Python, FastAPI, Next.js, React and REST APIs, AI designed in from day one.",
    updated: "2026-12-31",
    title: "AI-native software,",
    accent: "from the first line.",
    intro:
      "AI-native development means two things. AI is part of how the software gets built, with coding agents working under clear engineering rules. And AI is part of what the software does, designed in from the start instead of added at the end.",
    explained: [
      "I build full-stack products end to end: data model, REST APIs and back end, interface and deployment, in Python, TypeScript, FastAPI, Next.js, React and PostgreSQL. AI coding agents such as Claude Code speed up the work, while code review and quality gates keep the standard where a business needs it.",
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
      "portfolio-platform",
    ],
    faq: [
      {
        q: "What does AI-native development mean?",
        a: "Two things: AI is part of how the software is built, with coding agents working under clear engineering rules, and AI is part of what the software does, designed into the product from the start instead of added later.",
      },
      {
        q: "Do you use Claude Code?",
        a: "Yes. AI coding agents such as Claude Code are part of my daily workflow, with written project rules, code review and quality gates so the speed does not come at the cost of reliability.",
      },
      {
        q: "Is software built with AI coding agents ready for production?",
        a: "It is when the engineering discipline around it is. Agents work to written standards, every change is reviewed, and products are checked in a real browser and deployed early so problems surface in use, not after launch.",
      },
      {
        q: "Which technology do you build with?",
        a: "Python and TypeScript, with FastAPI and Flask on the back end, Next.js and React on the front end, PostgreSQL for data and Docker for deployment, plus the LLM tooling the product needs.",
      },
      {
        q: "Are you open to software engineer and full-stack roles in Dubai?",
        a: "Yes. I am based in Dubai, available immediately and open to software engineer, full-stack and backend developer roles as well as AI engineering positions, and to project work.",
      },
    ],
  },
  {
    slug: "claude-code",
    label: "Claude Code and AI-assisted engineering",
    metaTitle: "Claude Code Developer in Dubai",
    metaDescription:
      "Claude Code developer in Dubai: AI-assisted software development under written rules, context engineering, reusable agent skills and products built on Claude.",
    updated: "2026-12-31",
    title: "Claude Code,",
    accent: "under engineering rules.",
    intro:
      "Claude Code is part of how I build software every day. I use it as an engineering tool, working under written project rules, code review and quality gates, so the speed of an AI coding agent comes with the standards a production system needs. I also build on Anthropic's Claude models themselves: agentic products, reusable skills and the context that makes agents dependable.",
    explained: [
      "AI-assisted software development moves the engineering effort. Typing code becomes cheap; deciding what to build, writing the rules the agent follows and reviewing what it produces become the work. A coding agent is fast and literal, so the quality of its output follows the quality of its instructions.",
      "That is context engineering: giving an agent the project's structure, conventions, constraints and known traps in a form it can follow, then checking the result. This portfolio is built and maintained that way, with a written rulebook for its design system, its content rules and the checks every change must pass.",
      "Beyond coding, I have built on Claude in production. On an enterprise agentic AI platform with Claude at the core, I raised the platform's Skill Builder to the industry's published skill specification, and built an autonomous AI software-engineering agent and the skill-authoring framework behind it.",
    ],
    approach: [
      {
        title: "Write the rules first",
        body: "An agent follows what is written. Each project gets a rulebook for structure, naming, design tokens and what must never ship, and the agent works inside it.",
      },
      {
        title: "Package judgment as skills",
        body: "Repeated decisions become reusable skills. InGSkills holds 100+ self-contained engineering playbooks for agentic AI platforms, each usable in a new build on its own.",
      },
      {
        title: "Review every change",
        body: "Nothing ships on the agent's word. Type checks, linting, a production build and browser checks run before a change goes live, and a person reads the diff.",
      },
      {
        title: "Treat prompts as engineering",
        body: "Prompt engineering states the task, the constraints and the expected output, and the result is tested against them rather than trusted.",
      },
    ],
    applications: [
      "Full-stack products delivered faster with an AI coding agent under clear engineering rules.",
      "Project rulebooks and context files that keep coding agents to a team's standards.",
      "Reusable agent skills and playbooks for a team's recurring engineering work.",
      "Agentic products and assistants built on Claude and other leading models.",
    ],
    studies: [
      "portfolio-platform",
      "ingskills",
      "workflow-builder-assistant",
      "sse-event-centralisation",
      "llm-cost-optimisation",
      "nexadesk",
      "stockpilot",
    ],
    faq: [
      {
        q: "Do you use Claude Code professionally?",
        a: "Yes, every day. Claude Code works inside written project rules, and every change goes through type checks, linting, a build and review before it ships, so the speed does not cost reliability.",
      },
      {
        q: "What is context engineering?",
        a: "Designing what an AI agent knows before it acts: the project's structure, conventions, constraints and known pitfalls, written so the agent can follow them. Good context is the difference between an agent that guesses and one that works to a team's standards.",
      },
      {
        q: "Is code written with an AI coding agent ready for production?",
        a: "It is when the discipline around it is. Agents work to written standards, a person reviews every change, and the product is checked in a real browser and deployed early, so problems surface in use rather than after launch.",
      },
      {
        q: "Can you set up Claude Code for our team?",
        a: "Yes: a written rulebook for the codebase, reusable skills for recurring tasks and the review gates that keep output to standard. The same method maintains this portfolio, and InGSkills shows the skills side of it with 100+ engineering playbooks.",
      },
      {
        q: "Is this vibe coding?",
        a: "No. Vibe coding means accepting whatever an AI writes. I use AI-assisted development the other way round: the agent writes quickly inside written rules, and every change is type-checked, linted, built and reviewed before release. The public source of this portfolio shows the rulebook and the checks.",
      },
      {
        q: "Do you work with MCP (Model Context Protocol)?",
        a: "Yes, in practice. In my daily Claude Code work I connect the agent to tools through MCP servers, such as GitHub, Vercel, browser automation and documentation search, so it can read and act on real systems. I have not published an MCP server of my own.",
      },
      {
        q: "What have you built with Claude beyond coding?",
        a: "Work on an enterprise agentic platform with Claude at the core: an assistant that turns a plain-English requirement into a runnable workflow, the real-time layer that streams four AI experiences, and an AI cost plan that benchmarked four leading models and projects a 67% cut in operating cost.",
      },
    ],
  },
  {
    slug: "data-analytics",
    label: "Data analytics and BI",
    metaTitle: "Data Analyst and BI Developer in Dubai",
    metaDescription:
      "Data analyst in Dubai: Python, SQL and pandas analysis, data cleaning, and business intelligence dashboards in Power BI and Tableau that back every decision.",
    updated: "2026-12-31",
    title: "Data analytics",
    accent: "that ends in a decision.",
    intro:
      "I turn messy, scattered data into answers a decision-maker can act on: profiling and cleaning it, analysing it, and presenting it in dashboards and reports that show the evidence behind every number. Python, SQL and pandas do the heavy lifting, and Power BI and Tableau put the result in front of the people who decide.",
    explained: [
      "Data analysis is not the chart at the end. Most of the work comes first: finding which fields are complete, removing duplicates, reconciling records that disagree and fixing the structure so every later step works on the same shape. Analysis built on a shaky dataset only produces confident mistakes.",
      "The output is a decision, not a spreadsheet. A lead list ends in a costed buy-versus-build recommendation, a market dataset ends in a launch price a board can defend, and an AI bill ends in a roadmap with the expected saving attached to every move. The Google Data Analytics professional certificate and a Master in Data Science and Analytics with AI from I.T.Vedant sit behind the method.",
    ],
    approach: [
      {
        title: "Profile before you promise",
        body: "Every dataset starts with a column-by-column profile of what is complete, missing or duplicated. The B2B lead list was 51,532 rows across 62 columns before it was rebuilt into a fixed 92-column schema.",
      },
      {
        title: "Stop bad data at the door",
        body: "Integrity checks and validation rules block a batch before errors spread, and processing runs in resumable batches, so a failure costs one batch rather than the whole run.",
      },
      {
        title: "Show the evidence",
        body: "Every number traces back to its source. The valuation platform links each recommendation to the 52,647 verified listings and the calculated adjustments behind it.",
      },
      {
        title: "Present for the decision",
        body: "Dashboards are built around the reader's question: filters, period-over-period trends, exports that match the screen and alerts generated from the data itself.",
      },
    ],
    applications: [
      "Cleaning, deduplicating and restructuring large business datasets.",
      "Market, pricing and valuation analysis from scattered public sources.",
      "Financial dashboards with trends, comparisons, custom reports and alerts.",
      "Business intelligence dashboards in Power BI and Tableau for leadership reporting.",
      "Cost and usage analysis of production systems, ending in a prioritised plan.",
    ],
    studies: [
      "b2b-lead-intelligence",
      "jordan-valuation-engine",
      "loopr-finance-dashboard",
      "llm-cost-optimisation",
      "parksecure",
    ],
    faq: [
      {
        q: "What does a data analyst do for a business?",
        a: "Turns raw records into answers: profiling and cleaning the data, analysing it against the question the business is asking, and presenting the result so a decision-maker can act on it with the evidence in view.",
      },
      {
        q: "Which tools do you use for data analysis?",
        a: "Python with pandas and NumPy for cleaning and analysis, SQL with PostgreSQL and MySQL for querying, formatted Excel workbooks where a team already works, and Power BI and Tableau for dashboards. When the data has to be collected first, Playwright and asynchronous HTTP gather it.",
      },
      {
        q: "What data analytics qualifications do you hold?",
        a: "The Google Data Analytics professional certificate, issued through Coursera, and a Master in Data Science and Analytics with AI from I.T.Vedant. I also hold the IBM Generative AI Engineering professional certificate and a Master of Computer Applications.",
      },
      {
        q: "Can you work with incomplete or inconsistent data?",
        a: "That is most real data. For a Jordanian developer there were no published transaction prices, only asking prices cross-posted on six portals. Deduplicating and reconciling them produced 52,647 verified listings and a launch price built on that evidence.",
      },
      {
        q: "Are you open to data analyst roles in Dubai?",
        a: "Yes. I am based in Dubai, available immediately, and open to data analyst, business intelligence and analytics engineering roles alongside AI engineering work.",
      },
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
