import type { CaseStudy, ProjectCategory, SideProject } from "@/lib/types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "furat",
    category: "SaaS & Product Development",
    metaTitle: "FURAT: AI Business Automation Platform",
    metaDescription:
      "FURAT runs invoicing, inventory, sales and marketing for small businesses from one Telegram chat, turning photos and voice notes into business records.",
    updated: "2026-12-21",
    index: "01",
    title: "FURAT",
    kicker: "The whole business, run from one chat",
    summary:
      "FURAT puts invoicing, inventory, expenses, sales and marketing inside Telegram. A business owner sends a photo, a voice note or a sentence, and the work is done. Live with real businesses, built by a six-person team.",
    year: "2026",
    role: "AI product lead · six-person team",
    status: "Live with businesses",
    featured: true,
    span: "wide",
    stack: [
      "Conversational business",
      "Document AI",
      "Voice AI",
      "Marketing automation",
      "Business operations",
    ],
    context:
      "India has 63 million MSMEs, and most still run on notebooks, WhatsApp and memory. Owners do not lack ambition; they lack time, and they will not stop to learn another dashboard. FURAT gives them one conversation that runs the business.",
    problem:
      "Every new app is another thing to learn and another place for work to get lost. The product had to live where the owner already is, understand a photo or a spoken sentence, and return a finished business result in seconds.",
    built: [
      "Invoice capture that turns a photo into a clean, logged record, removing the manual entry step that used to eat minutes out of every sale.",
      "A voice sales agent that takes a lead from a voice note and qualifies it automatically, so no enquiry goes cold.",
      "A business command centre inside chat, where the owner can see and update daily operations without opening a spreadsheet.",
      "An AI marketing engine that drafts and schedules social posts, keeping the business visible without hiring an agency.",
      "A single automation platform underneath it all, so the team can launch a new service in days instead of rebuilding the business for every feature.",
    ],
    architecture: {
      caption: "One conversation in. A fully run business out.",
      layers: [
        { label: "Owner", nodes: ["Photo", "Voice note", "Plain text"] },
        {
          label: "AI desk",
          nodes: [
            "Invoice capture",
            "Voice sales agent",
            "Operations manager",
            "Marketing engine",
          ],
        },
        {
          label: "Business",
          nodes: [
            "Clean records",
            "Qualified leads",
            "Daily operations",
            "Consistent presence",
          ],
        },
        { label: "Result", nodes: ["One place to work", "No new apps"] },
      ],
    },
    decisions: [
      {
        title: "Make adoption effortless",
        body: "The best automation is the one people keep using. Telegram is already open on every owner's phone, so the product lives there: no download, no training, no dashboard to ignore. The value arrives in the same conversation they already check every day.",
      },
      {
        title: "One conversation, the whole business",
        body: "Accounting, inventory, sales and marketing usually live in four disconnected tools. Bringing them into one thread means the owner sees the business as it is, not a pile of apps that each tell a different story.",
      },
      {
        title: "Solve the hours that cost the most first",
        body: "We prioritised invoice capture and marketing because those were the two jobs taking the most owner-hours and losing the most revenue. Shipping the highest-value work first is what turned the product from a clever idea into something businesses use every day.",
      },
    ],
    gallery: [
      {
        src: "/projects/furat-bill.webp",
        alt: "FURAT turning a spoken sale into an itemised bill",
        caption: "Say what was sold and the bill is ready to send.",
      },
      {
        src: "/projects/furat-dues.webp",
        alt: "FURAT customer list with outstanding amounts",
        caption: "Every credit sale tracked, with a reminder ready.",
      },
      {
        src: "/projects/furat-posts.webp",
        alt: "FURAT festival calendar with posts to create",
        caption: "Festival posts made from a product photo.",
      },
      {
        src: "/projects/furat-approve.webp",
        alt: "FURAT cash memo waiting for the owner's approval",
        caption: "Nothing goes out until the owner approves it.",
      },
    ],
    results: [
      {
        value: "1",
        label: "Conversation runs the business",
        note: "invoicing, inventory, sales and marketing",
      },
      {
        value: "Seconds",
        label: "Paper invoice to clean record",
        note: "no manual data entry",
      },
      {
        value: "24/7",
        label: "Every lead qualified",
        note: "sales follow-up that never sleeps",
      },
      {
        value: "4",
        label: "Core business functions automated",
        note: "in a channel owners already use",
      },
    ],
    screenshot: {
      src: "/projects/furat.webp",
      alt: "FURAT home page showing a shop owner speaking a bill into a phone",
    },
    links: [{ label: "Visit furat.io", href: "https://furat.io/" }],
  },

  {
    slug: "dubai-operations-platform",
    category: "Enterprise Automation",
    metaTitle: "Dubai Operations: Workflow Automation",
    metaDescription:
      "A role-based operations platform for a Dubai fabrication business: order-to-billing workflow, approval gates and audit trail on React, Bun and PostgreSQL.",
    updated: "2026-12-21",
    index: "02",
    title: "Dubai Operations Platform",
    kicker: "Nine roles. One platform. Zero handoff chaos.",
    summary:
      "An enterprise operations platform that runs an international client's order-to-billing lifecycle end to end. Nine distinct roles, one shared source of truth, and every approval in the right hands.",
    year: "2026",
    role: "Delivery lead · client demos, requirements and end-to-end quality",
    status: "Delivered to client",
    featured: true,
    span: "wide",
    stack: [
      "Enterprise operations",
      "Role-based platforms",
      "Workflow automation",
      "Approval workflows",
    ],
    context:
      "An international operations business was running a complex order-to-billing process across spreadsheets, inboxes and disconnected tools. Nine different roles touched the same order, each with a different job and a different view.",
    problem:
      "The challenge was not automating a single step. It was giving nine different people one coherent system without flattening their jobs into a generic dashboard, and without letting a handoff fall through the cracks.",
    built: [
      "A single order-to-billing lifecycle covering intake, production, quality, dispatch and billing, with every handoff visible.",
      "A permission model built around real jobs, so each of the nine roles sees exactly what they need and nothing they do not.",
      "Three approval checkpoints that keep accountability in the right hands without slowing the work down.",
      "Guidance inside the product for each role, so new team members become productive without a manual or a queue of questions.",
      "Team-based onboarding that gets a new person contributing in minutes instead of a day of permission admin.",
    ],
    architecture: {
      caption: "One order. Nine roles. Every handoff owned.",
      layers: [
        { label: "People", nodes: ["9 roles", "Sales to billing"] },
        { label: "Access", nodes: ["Role-based views", "Team onboarding"] },
        {
          label: "Workflow",
          nodes: ["Intake", "Production", "Quality", "Dispatch", "Billing"],
        },
        { label: "Control", nodes: ["3 approval gates", "Full audit trail"] },
      ],
    },
    decisions: [
      {
        title: "Design around the job, not the org chart",
        body: "Each of the nine roles was designed from the work that person owns every day. The result is a platform that feels built for each team, not a generic system they have to work around.",
      },
      {
        title: "Permissions that scale with the business",
        body: "Access is attached to roles and teams, not hardcoded into screens. Adding a new team, a new project or a new persona is a configuration change, not a rebuild.",
      },
      {
        title: "Make the handoff the feature",
        body: "Most operational failures happen between steps. Every handoff is visible, owned and gated, so the order moves forward instead of waiting in someone's inbox.",
      },
    ],
    tech: {
      caption: "One typed system, from the screen to the database.",
      layers: [
        {
          label: "Interface",
          nodes: [
            "React",
            "TanStack Start",
            "TanStack Query",
            "Role-based views",
          ],
        },
        {
          label: "API",
          nodes: [
            "Elysia on Bun",
            "Zod validation",
            "Role and team permissions",
          ],
        },
        { label: "Data", nodes: ["PostgreSQL", "Drizzle ORM", "Audit trail"] },
        {
          label: "Documents",
          nodes: ["Excel import and export", "PDF processing"],
        },
        { label: "Delivery", nodes: ["Docker"] },
      ],
    },
    results: [
      {
        value: "9",
        label: "Roles working in one platform",
        note: "sales through billing",
      },
      {
        value: "6",
        label: "Workflows automated",
        note: "intake to billing",
      },
      {
        value: "Zero",
        label: "Handoffs lost between teams",
        note: "every step owned and visible",
      },
      {
        value: "1",
        label: "Source of truth",
        note: "no spreadsheets, no lost work",
      },
    ],
  },

  {
    slug: "rfq-purchase-order-automation",
    category: "Enterprise Automation",
    metaTitle: "AI RFQ-to-Purchase Order Automation",
    metaDescription:
      "A 55-step agentic AI procurement workflow on Microsoft 365 email: it reads RFQs, prices every line, routes quotes for approval and issues purchase orders.",
    updated: "2026-12-24",
    index: "03",
    title: "Intelligent RFQ-to-Purchase Order Automation",
    kicker: "From inbox to purchase order, on autopilot",
    summary:
      "A 55-step AI workflow for a maritime supply trading company. It reads every incoming email, recognises what it is, prices each request from stock, history or live supplier replies, and turns a customer's yes into supplier purchase orders, with a person approving every quote.",
    year: "2026",
    role: "Enterprise AI platform team",
    status: "Tested end to end",
    featured: true,
    span: "wide",
    stack: [
      "Agentic workflow",
      "Email intelligence",
      "Procurement automation",
      "Human-in-the-loop",
      "Document generation",
      "Audit trail",
    ],
    context:
      "A maritime supply trader sits between vessel operators who need parts and consumables, and the suppliers who carry them. Every request for quotation arrived by email and was handled by hand: read the message, log it in a spreadsheet, check stock, chase suppliers for prices, build the quote, get it approved, then draft a purchase order for each supplier once the customer said yes.",
    problem:
      "Quotes took hours or days, requests slipped through the inbox, and nobody could see where a deal stood. The business needed one system that understands an email the moment it lands, prices every line correctly, waits for suppliers without losing the thread, and still keeps a person in control of every quote that leaves the company.",
    built: [
      "Intelligent email classification: every message in the shared inbox is read by an AI agent and routed as a new RFQ, an order confirmation, a supplier response or other mail.",
      "RFQ processing that extracts each requested item, matches the customer, and checks warehouse stock and recent supplier prices line by line.",
      "Three pricing paths decided per request: quote straight from stock, quote from a recent supplier price, or send a supplier inquiry and wait for the reply.",
      "Supplier response handling: replies carry a reference token, so each answer is matched to the exact paused request, prices are stored, and the waiting quote resumes on its own.",
      "Human-in-the-loop approval: every priced quote, with its margin, stops for a person to approve or reject before it reaches the customer.",
      "Order confirmation processing that validates the accepted quote, groups the lines by supplier, and issues one numbered purchase order document per supplier, plus an acknowledgement to the customer.",
      "A full audit trail: every request moves through clear statuses, from received to fulfilled, and every change is recorded for operational visibility.",
      "End-to-end workflow testing across all four routes, including real emails sent and received through Microsoft 365.",
    ],
    architecture: {
      caption:
        "One inbox in. Quotes and purchase orders out, with a person in control.",
      layers: [
        {
          label: "Inbox",
          nodes: ["Customer RFQs", "Order confirmations", "Supplier replies"],
        },
        {
          label: "AI triage",
          nodes: [
            "Email classifier",
            "Line-item extraction",
            "Reference matching",
          ],
        },
        {
          label: "Pricing",
          nodes: [
            "Stock check",
            "Recent supplier prices",
            "Supplier inquiries",
          ],
        },
        {
          label: "Control",
          nodes: ["Supplier wait gate", "Margin approval", "Status lifecycle"],
        },
        {
          label: "Output",
          nodes: [
            "Customer quotation",
            "Supplier purchase orders",
            "Audit trail",
          ],
        },
      ],
    },
    tech: {
      caption: "A 55-step workflow on an enterprise agentic AI platform.",
      layers: [
        {
          label: "Trigger",
          nodes: ["Microsoft 365 email", "Microsoft Graph webhooks"],
        },
        {
          label: "Workflow engine",
          nodes: [
            "Directed workflow graph",
            "LLM agent steps",
            "Loops and decisions",
          ],
        },
        {
          label: "Control",
          nodes: [
            "Event-driven wait gate",
            "Human approval step",
            "Idempotent actions",
          ],
        },
        {
          label: "Data",
          nodes: ["PostgreSQL", "Concurrency-safe numbering", "Audit events"],
        },
        { label: "Output", nodes: ["PDF documents", "Outbound email"] },
      ],
    },
    decisions: [
      {
        title: "One workflow, four routes",
        body: "The business described two processes: answer the RFQ, then fulfil the order. Running them as one workflow with a classifier at the front means every email takes the right route, and a supplier reply can wake the exact quote that was waiting for it.",
      },
      {
        title: "People approve, the system prepares",
        body: "Pricing is where a trader makes or loses money, so automation stops one step short of the customer. The system does the reading, matching and arithmetic; a person approves the margin. Speed without giving up control.",
      },
      {
        title: "Wait without losing the thread",
        body: "Supplier prices can take hours. Each inquiry carries its own reference, so the paused request resumes the moment the matching reply lands, or after a set time limit, and nothing has to be chased by hand.",
      },
    ],
    results: [
      {
        value: "55",
        label: "Automated workflow steps",
        note: "from inbox to purchase order",
      },
      {
        value: "4",
        label: "Email routes handled automatically",
        note: "RFQ, order, supplier reply, other",
      },
      {
        value: "< 15 min",
        label: "Quotation turnaround design target",
        note: "for in-stock requests",
      },
      {
        value: "100%",
        label: "Quotes approved by a person",
        note: "before they reach the customer",
      },
    ],
  },

  {
    slug: "buddyai-platform",
    category: "Artificial Intelligence & Agentic AI",
    metaTitle: "BuddyAI: LangGraph Agentic AI Platform",
    metaDescription:
      "BuddyAI is an agentic AI platform built with LangGraph and Qdrant retrieval: streamed chat, web search, accounts and payments, run as Docker microservices.",
    updated: "2026-12-21",
    index: "04",
    title: "BuddyAI",
    kicker: "A conversational AI foundation built to scale",
    summary:
      "A multi-tenant conversational AI platform that lets a business launch its own AI assistant with conversation history, user accounts, subscriptions and payments built in. Every part scales independently, so the product grows without a rewrite.",
    year: "2026",
    role: "Design and delivery lead",
    status: "Platform complete",
    featured: true,
    span: "narrow",
    stack: [
      "Conversational AI",
      "Scalable platform",
      "Subscription billing",
      "Agent orchestration",
    ],
    context:
      "Most AI chat products start as one application that holds everything: conversation history, login, payments and agent logic. The demo works, then growth turns every new feature into a risky change to the same fragile system.",
    problem:
      "The goal was to build the foundation a real conversational product needs from day one: separate concerns, independent scale, and an agent layer that can evolve without dragging authentication or billing along with it.",
    built: [
      "A complete conversational experience: history, streaming answers and account management, ready for real users.",
      "An agent layer where the reasoning flow is a visible graph, so new behaviours are added without rewriting the conversation.",
      "Subscriptions and payments built in: order creation, payment verification and a full user and session model.",
      "One front door for every service, with shared context so a conversation never loses the thread.",
      "Independent services for conversation, identity, payments and agents, so each can scale on its own.",
    ],
    architecture: {
      caption: "One front door. Four services. Room to grow.",
      layers: [
        { label: "Customer", nodes: ["Web chat", "Conversation history"] },
        { label: "Gateway", nodes: ["One entry point", "Shared context"] },
        {
          label: "Services",
          nodes: [
            "Conversation",
            "Identity",
            "Payments",
            "Agent orchestration",
          ],
        },
        {
          label: "Outcome",
          nodes: ["Independent scale", "Faster feature launches"],
        },
      ],
    },
    decisions: [
      {
        title: "Build for the next ten features",
        body: "One service would have shipped faster. Four services make the next feature cheaper, because each part of the product can change without putting the whole platform at risk. The extra discipline up front buys years of room to grow.",
      },
      {
        title: "Make the agent visible",
        body: "Conversation logic buried in conditionals is impossible to improve. A graph makes every step and branch visible, so adding a capability is a design decision rather than a debugging session.",
      },
      {
        title: "Own the whole customer journey",
        body: "A conversation product is not just a chat box. Identity, payments and history are part of the experience, so they were designed as first-class services rather than bolted on later.",
      },
    ],
    contribution: [
      "Designed and built the whole platform myself: the React front end, the gateway and all four back-end services.",
      "Wrote the agent as a LangGraph graph that can work with Groq, Gemini or OpenRouter models, search the web and draw on a Qdrant knowledge store.",
      "Built sign-in on Firebase with sessions held in Redis, and subscriptions on Razorpay with order creation and payment verification.",
      "Packaged every service in its own Docker container, so each one deploys and scales on its own.",
    ],
    tech: {
      caption: "Every service owns one job, behind one gateway.",
      layers: [
        {
          label: "Client",
          nodes: ["React", "Redux Toolkit", "Firebase sign-in"],
        },
        { label: "Gateway", nodes: ["Express", "Service routing"] },
        {
          label: "Services",
          nodes: [
            "Chat",
            "Identity · Redis sessions",
            "Billing · Razorpay",
            "Agent · LangGraph",
          ],
        },
        {
          label: "AI",
          nodes: [
            "Groq",
            "Gemini",
            "OpenRouter",
            "Qdrant retrieval",
            "Tavily web search",
          ],
        },
        {
          label: "Data",
          nodes: ["MongoDB", "Amazon S3 files", "Docker per service"],
        },
      ],
    },
    results: [
      {
        value: "Weeks",
        label: "To a launch-ready AI product",
        note: "chat, accounts, billing and agents included",
      },
      {
        value: "Instant",
        label: "Streamed answers",
        note: "users read as the answer is written",
      },
      {
        value: "Ready",
        label: "For real customers",
        note: "identity, payments and history built in",
      },
      {
        value: "Zero",
        label: "Rewrites needed to grow",
        note: "add capabilities without rebuilding",
      },
    ],
    screenshot: {
      src: "/projects/buddyai-platform.webp",
      alt: "BuddyAI chat beside the code it generated for a timer page",
    },
  },

  {
    slug: "nexadesk",
    category: "SaaS & Product Development",
    metaTitle: "NexaDesk: AI Support Ticket Triage",
    metaDescription:
      "NexaDesk is a multi-tenant AI support desk that triages tickets and streams draft replies, built with Next.js, FastAPI and Llama 3.3 on Groq. Live demo.",
    updated: "2026-12-21",
    index: "05",
    title: "NexaDesk",
    kicker: "Support that triages itself",
    summary:
      "An AI support desk that reads every incoming ticket, sets its priority and category, and drafts the reply before an agent opens it. Multi-tenant from the ground up, so every organisation's conversations stay private. Running as a public live demo.",
    year: "2026",
    role: "Sole developer, design to deployment",
    status: "Live demo",
    featured: true,
    span: "half",
    stack: [
      "AI support automation",
      "Multi-tenant SaaS",
      "Real-time AI",
      "Workflow automation",
    ],
    context:
      "Support teams lose their day to triage: reading tickets, deciding what matters, routing them and starting from a blank page. The work is repetitive, but the cost of getting it wrong is a customer who waits too long.",
    problem:
      "The product had to do three things well at once: understand a ticket the moment it arrives, give the agent a useful head start, and guarantee that no organisation ever sees another's data.",
    built: [
      "AI triage on every ticket: priority, category and routing decided the moment it arrives.",
      "Drafted replies that stream in while the agent reads, cutting the blank-page problem out of every response.",
      "A hard tenancy boundary that keeps every organisation's tickets, users and conversations completely separate.",
      "A full organisation lifecycle: invite, accept, assign roles and start working without manual setup.",
      "Admin and member experiences designed around what each person needs to do, not a single screen for everyone.",
    ],
    architecture: {
      caption: "Every ticket understood, prioritised and answered faster.",
      layers: [
        { label: "Request", nodes: ["Every incoming ticket"] },
        { label: "AI triage", nodes: ["Priority", "Category", "Routing"] },
        { label: "Agent", nodes: ["Draft reply, instantly", "Full context"] },
        { label: "Isolation", nodes: ["Every organisation separate"] },
        { label: "Outcome", nodes: ["Faster answers", "Happier customers"] },
      ],
    },
    decisions: [
      {
        title: "Answer before the agent asks",
        body: "The best support tool removes the first five minutes of every ticket. Triage and a drafted response are waiting when the agent opens the conversation, so they spend their time helping the customer instead of sorting the queue.",
      },
      {
        title: "Isolation is not a feature, it is the foundation",
        body: "One organisation's data must never appear in another's workspace. Tenancy is enforced at the deepest layer of the product, so privacy does not depend on every future feature remembering to check.",
      },
      {
        title: "Speed the customer can feel",
        body: "Suggestions stream as they are written instead of arriving after a spinner. The agent starts reading immediately, and the customer gets a faster, more thoughtful answer.",
      },
    ],
    contribution: [
      "Designed and built all three services myself: the dashboard, the API and the AI service.",
      "Modelled the data around the organisation, so every ticket, user and conversation belongs to exactly one tenant.",
      "Built ticket triage and streamed reply drafts on LangChain, running Llama 3.3 70B on Groq.",
      "Set up accounts, organisations and invitations with BetterAuth, and deployed the live demo.",
    ],
    tech: {
      caption: "Three services, one tenant boundary.",
      layers: [
        { label: "Dashboard", nodes: ["Next.js", "Zustand", "Tailwind CSS"] },
        {
          label: "API",
          nodes: ["Elysia", "BetterAuth organisations", "Drizzle ORM"],
        },
        {
          label: "AI service",
          nodes: ["FastAPI", "LangChain", "Llama 3.3 70B on Groq"],
        },
        { label: "Data", nodes: ["PostgreSQL", "Organisation-scoped tables"] },
      ],
    },
    results: [
      {
        value: "Instant",
        label: "Ticket triage on arrival",
        note: "priority, category and routing",
      },
      {
        value: "Faster",
        label: "Replies drafted before the agent starts",
        note: "no blank page, no delay",
      },
      {
        value: "Private",
        label: "Every organisation isolated",
        note: "privacy built into the foundation",
      },
      {
        value: "Live",
        label: "Public demo",
        note: "multi-tenant, open to try",
      },
    ],
    screenshot: {
      src: "/projects/nexadesk.webp",
      alt: "NexaDesk showing a suggested reply to a support ticket",
    },
    links: [
      {
        label: "Try the live demo",
        href: "https://nexadesk-frontend.onrender.com",
      },
      {
        label: "Explore the project",
        href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/NexaDesk",
      },
    ],
  },

  {
    slug: "stockpilot",
    category: "SaaS & Product Development",
    metaTitle: "StockPilot: AI Inventory and Procurement",
    metaDescription:
      "StockPilot is an AI inventory management and procurement prototype: four user roles and streamed reorder reports, built on Next.js, FastAPI and PostgreSQL.",
    updated: "2026-12-21",
    index: "06",
    title: "StockPilot",
    kicker: "Know what to reorder, and why",
    summary:
      "An AI inventory and procurement platform that tells each role what to reorder, what it will cost and why it matters, before a shortage reaches the customer. Multi-tenant and role-aware, built as a working prototype.",
    year: "2026",
    role: "Sole developer, design to build",
    status: "Working prototype",
    featured: true,
    span: "half",
    stack: [
      "AI procurement",
      "Inventory intelligence",
      "Multi-tenant SaaS",
      "Role-based workflows",
    ],
    context:
      "Inventory teams do not struggle to count stock. They struggle to decide what to do next: which item to reorder, how much, from whom, and before it becomes urgent. By the time the spreadsheet is updated, the decision is often already late.",
    problem:
      "A stock report tells you what happened. The product had to tell each person what to do next, in the language of their role, without exposing one business's inventory to another.",
    built: [
      "AI procurement recommendations that explain what to reorder, how urgently, and the reasoning behind the call.",
      "Streamed procurement reports that keep the buying team moving instead of waiting on a loading screen.",
      "Four role levels, owner to member, each with the view and decisions that belong to their job.",
      "A complete organisation lifecycle with role assignment, so a new business or team member is productive immediately.",
      "A tenancy boundary that keeps every organisation's inventory, suppliers and decisions private.",
    ],
    architecture: {
      caption: "Stock signals in. Clear procurement decisions out.",
      layers: [
        {
          label: "Signals",
          nodes: ["Stock levels", "Supplier data", "Demand"],
        },
        {
          label: "Intelligence",
          nodes: [
            "Reorder recommendations",
            "Priority and quantity",
            "Reasoning",
          ],
        },
        { label: "People", nodes: ["Owner", "Admin", "Manager", "Member"] },
        { label: "Isolation", nodes: ["Every business separate"] },
        { label: "Outcome", nodes: ["Fewer shortages", "Faster purchasing"] },
      ],
    },
    decisions: [
      {
        title: "Recommendations beat reports",
        body: "A number on a dashboard still leaves the decision to the reader. A recommendation with a reason tells them what to do next, which is the difference between a report people open and a product people rely on.",
      },
      {
        title: "Four roles, one truth",
        body: "Every role sees the same inventory through the lens of their job. That keeps the whole business aligned without building four separate systems or letting anyone drown in data they do not need.",
      },
      {
        title: "Explain the why",
        body: "A reorder recommendation is only trusted when the reasoning is visible. The product shows the signal behind every suggestion, so the buying team can act with confidence instead of second-guessing the system.",
      },
    ],
    contribution: [
      "Designed and built all three services myself, on Bun and Python.",
      "Built the four-level role model, owner to member, enforced by the API on every request.",
      "Built single-product AI insights and organisation-wide procurement reports, streamed to the browser as they are written.",
      "Added email-matched invitations and automatic SKUs, so a new team and its catalogue are ready in minutes.",
    ],
    tech: {
      caption: "Stock data in, a streamed procurement report out.",
      layers: [
        {
          label: "Web app",
          nodes: ["Next.js", "React 19", "Zustand", "Tailwind CSS"],
        },
        {
          label: "API",
          nodes: [
            "Elysia on Bun",
            "BetterAuth",
            "Drizzle ORM",
            "Server-sent events",
          ],
        },
        { label: "AI service", nodes: ["FastAPI", "LangChain", "Groq"] },
        { label: "Data", nodes: ["PostgreSQL", "Organisation-scoped data"] },
      ],
    },
    results: [
      {
        value: "AI",
        label: "Explained reorder recommendations",
        note: "what to buy, how much, and why",
      },
      {
        value: "Earlier",
        label: "Reorder decisions",
        note: "before a shortage reaches the customer",
      },
      {
        value: "Aligned",
        label: "Every role, one source of truth",
        note: "owner to member",
      },
      {
        value: "Private",
        label: "Every business isolated",
        note: "inventory and suppliers stay private",
      },
    ],
    screenshot: {
      src: "/projects/stockpilot.webp",
      alt: "StockPilot dashboard with stock alerts and recent activity",
    },
    links: [
      {
        label: "Explore the project",
        href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/StockPilot",
      },
    ],
  },

  {
    slug: "jordan-valuation-engine",
    category: "Data Analytics & Machine Learning",
    metaTitle: "Real-Estate AI Valuation Platform",
    metaDescription:
      "A real-estate valuation platform for a Jordanian developer: six property portals merged into 52,647 clean listings, a comparable engine, explainable prices.",
    updated: "2026-12-24",
    index: "07",
    title: "Real-Estate Valuation Intelligence",
    kicker: "A launch price the board can defend",
    summary:
      "A valuation intelligence platform for a Jordanian developer: six marketplaces unified into one clean market view, a comparable-based appraisal engine, and a recommendation that shows its evidence. Built to price a tower launch right the first time.",
    year: "2026",
    role: "Design and delivery lead",
    status: "Delivered to client",
    featured: true,
    span: "narrow",
    stack: [
      "Market intelligence",
      "Valuation modelling",
      "Explainable AI",
      "Geospatial analytics",
    ],
    context:
      "A developer had a finished tower and one irreversible decision: the launch price. In Jordan a launch price can go up but must never come down, because a public cut destroys buyer confidence. The number had to be right, and it had to survive a board room.",
    problem:
      "Jordan publishes no unit-level transaction prices, so there is no perfect dataset to learn from. The only signals are asking prices scattered across six portals, cross-posted and inconsistent. The challenge was to turn that noise into a recommendation a board could trust.",
    built: [
      "A unified market view from six portals: 52,647 verified listings after removing duplicates and reconciling conflicting attributes.",
      "A comparable-based appraisal engine that prices any unit against the closest real market evidence, with every adjustment calculated rather than assumed.",
      "An evidence trail behind every number, so any recommendation can be traced to the listings and reasoning that produced it.",
      "An interactive market map and a natural-language analyst that answers board-level questions against the same live data.",
      "A pricing recommendation bounded by construction cost and rental yield, so the number is ambitious but never detached from reality.",
    ],
    architecture: {
      caption: "Scattered market signals in. One defensible launch price out.",
      layers: [
        {
          label: "Market",
          nodes: ["6 portals", "52,647 clean listings"],
        },
        {
          label: "Intelligence",
          nodes: ["Comparable engine", "Evidence on every number"],
        },
        {
          label: "Decision",
          nodes: ["Board-ready valuation", "Cost and yield guardrails"],
        },
        {
          label: "Experience",
          nodes: ["Market map", "AI analyst", "Full audit trail"],
        },
      ],
    },
    decisions: [
      {
        title: "Transparency wins the board room",
        body: "A black-box number cannot be defended when a board member asks why. Every premium, every comparable and every adjustment is visible, so the conversation is about the evidence instead of trust.",
      },
      {
        title: "Price from the market, not from a guess",
        body: "The engine builds every answer from the closest live comparables and the client's own methodology. It shows its work at every step, so each number arrives with the evidence behind it.",
      },
      {
        title: "Protect the downside",
        body: "A launch price is hard to reverse. The engine anchors every recommendation between a construction-cost floor and a rent-yield ceiling, so ambition never turns into a number the market can reject.",
      },
    ],
    results: [
      {
        value: "6 → 1",
        label: "Marketplaces unified into one view",
        note: "clean, deduplicated, current",
      },
      {
        value: "52,647",
        label: "Market listings analysed",
        note: "every one traceable",
      },
      {
        value: "1",
        label: "Launch price, ready for the board",
        note: "built on evidence, not opinion",
      },
      {
        value: "100%",
        label: "Recommendations with an audit trail",
        note: "no black box",
      },
    ],
  },

  {
    slug: "llm-cost-optimisation",
    category: "Artificial Intelligence & Agentic AI",
    metaTitle: "LLM Cost Optimisation for an AI Platform",
    metaDescription:
      "LLM cost optimisation for an enterprise AI platform: each call traced to its prompt, four models benchmarked on live traffic, a plan projecting a 67% saving.",
    updated: "2026-12-24",
    index: "08",
    title: "AI Cost Reduction",
    kicker: "A plan to cut AI spend by 67% without cutting quality",
    summary:
      "The platform's AI bill was climbing. I traced every dollar to the prompts and call paths that created it, benchmarked four leading models on real traffic, and turned the findings into a cost plan projecting a 67% reduction in operating cost.",
    year: "2026",
    role: "AI cost and strategy lead",
    status: "Optimisation plan delivered",
    featured: true,
    span: "narrow",
    stack: ["AI cost engineering", "Model strategy", "Production analytics"],
    context:
      "AI costs grow quietly. Every new agent, every longer prompt and every extra tool call adds to the bill, and the invoice tells you almost nothing about which decision caused it.",
    problem:
      "The question was not how much the platform spent. It was which part of the product was buying the least value per token, and what to do about it without making the AI worse.",
    built: [
      "A complete cost map of the platform's live AI traffic, down to the prompt block and call path responsible for each dollar.",
      "A benchmark of four leading models on identical real workloads, so the comparison reflected the actual product rather than a marketing page.",
      "The removal of low-value acknowledgement calls that were consuming up to 36% of a heavy conversation's cost.",
      "A prioritised cost roadmap the team could act on immediately, with the expected saving attached to every move.",
    ],
    architecture: {
      caption:
        "Live traffic in. The real cost drivers out. A smaller bill on the other side.",
      layers: [
        {
          label: "Traffic",
          nodes: ["Live AI conversations", "Every call path"],
        },
        {
          label: "Attribution",
          nodes: ["Prompt-level cost map", "Waste identified"],
        },
        {
          label: "Strategy",
          nodes: ["4 models benchmarked", "Low-value calls removed"],
        },
        {
          label: "Result",
          nodes: ["67% projected saving", "No quality sacrifice"],
        },
      ],
    },
    decisions: [
      {
        title: "Measure the bill, not the brochure",
        body: "A pricing page tells you what a token costs. It does not tell you what your product will spend. Benchmarking on real traffic showed where the money went and which savings were real.",
      },
      {
        title: "Bank the saving that survives",
        body: "Headline discounts shrink once reasoning tokens and real call patterns are included. We tested every claim against production and built the plan around the 67% that survived.",
      },
      {
        title: "Remove waste before negotiating",
        body: "The biggest saving was not a cheaper model. It was deleting calls that added nothing to the user's experience. No negotiation can recover money the product should never have spent.",
      },
    ],
    results: [
      {
        value: "67%",
        label: "Projected cut in AI operating cost",
        note: "modelled on live production traffic",
      },
      {
        value: "36%",
        label: "Of heavy-call cost eliminated",
        note: "low-value calls removed",
      },
      {
        value: "Zero",
        label: "Quality lost",
        note: "same answers, smaller bill",
      },
      {
        value: "Live",
        label: "Savings on every conversation",
        note: "measured in production",
      },
    ],
  },

  {
    slug: "sse-event-centralisation",
    category: "Software Engineering & Database Systems",
    metaTitle: "Real-Time AI Streaming Delivery Layer",
    metaDescription:
      "A real-time streaming layer for an enterprise AI platform: four AI agents stream through one reliable channel, so answers arrive instantly and consistently.",
    updated: "2026-12-24",
    index: "09",
    title: "Real-Time AI Delivery",
    kicker: "Every answer, instantly, without disruption",
    summary:
      "The real-time delivery layer behind an enterprise AI platform. Four AI experiences now stream through one reliable layer, so answers arrive instantly and identically, even as the platform evolves underneath.",
    year: "2026",
    role: "Real-time platform lead",
    status: "Live in production",
    featured: true,
    span: "narrow",
    stack: [
      "Real-time AI",
      "Streaming infrastructure",
      "Reliability engineering",
    ],
    context:
      "An enterprise AI platform streams its answers to users in real time. As the platform grew, four different AI experiences each handled that stream in their own way, which made every improvement slower and riskier than it needed to be.",
    problem:
      "The platform could not afford a single broken response. The goal was to rebuild the delivery layer behind four live AI experiences without users noticing anything except a faster, more reliable product.",
    built: [
      "One real-time delivery layer behind every AI experience, replacing four separate approaches with a single, consistent standard.",
      "All four AI agent experiences moved onto the new layer at once, with no visible change for users.",
      "Guaranteed output fidelity: every answer leaves the platform in exactly the shape the interface expects.",
      "A foundation that lets the team launch new AI experiences in hours instead of rebuilding the plumbing each time.",
    ],
    architecture: {
      caption: "Four AI experiences. One delivery layer. Zero disruption.",
      layers: [
        { label: "Experiences", nodes: ["4 AI agents"] },
        {
          label: "Delivery",
          nodes: ["One real-time layer", "Consistent output"],
        },
        {
          label: "Customer",
          nodes: ["Instant streaming", "Identical answers"],
        },
        { label: "Platform", nodes: ["Faster launches", "Zero disruption"] },
      ],
    },
    decisions: [
      {
        title: "Invisible upgrades are the standard",
        body: "The best infrastructure change is the one nobody has to think about. Every user kept the same experience while the entire delivery layer underneath them changed, which is exactly the point.",
      },
      {
        title: "One standard beats four exceptions",
        body: "Four different streaming approaches meant four places to fix and four ways to fail. Consolidating on one standard made the product easier to improve and impossible to drift apart.",
      },
      {
        title: "Protect the experience, not just the code",
        body: "The measure of success was not that the change shipped. It was that not one conversation broke, not one answer changed, and not one user noticed the transition.",
      },
    ],
    results: [
      {
        value: "Zero",
        label: "Interrupted conversations",
        note: "through a platform-wide upgrade",
      },
      {
        value: "100%",
        label: "Answer consistency",
        note: "same output before and after the upgrade",
      },
      {
        value: "4",
        label: "AI experiences upgraded at once",
        note: "without a visible change",
      },
      {
        value: "Live",
        label: "In production",
        note: "serving real users",
      },
    ],
  },

  {
    slug: "workflow-builder-assistant",
    category: "Artificial Intelligence & Agentic AI",
    metaTitle: "Agentic AI Workflow Builder Assistant",
    metaDescription:
      "An agentic AI assistant that turns a plain-English request into a complete, runnable automation workflow with 10+ node types and branching logic.",
    updated: "2026-12-24",
    index: "10",
    title: "Agentic Workflow Builder",
    kicker: "Describe the automation. Get a working workflow.",
    summary:
      "The platform's visual builder lets anyone assemble an automation on a canvas, but a blank canvas stops most people before they start. This assistant turns a plain-English description into a complete, valid, running workflow, with 10+ node types, branching logic and a layout anyone can read.",
    year: "2026",
    role: "Product and engineering lead",
    status: "Live in the platform",
    featured: true,
    span: "wide",
    stack: [
      "Conversational AI",
      "No-code automation",
      "Visual workflow design",
      "Guardrailed generation",
    ],
    context:
      "Automation tools promise to put power in everyone's hands, then hand people a blank canvas and a library of nodes. The gap between an idea and a working workflow is where most automation projects die.",
    problem:
      "Generating a workflow is not a writing task. The result has to be a real automation the platform can run: the right nodes, the right connections, every branch resolved, and a layout a non-engineer can understand at a glance.",
    built: [
      "A plain-English assistant that turns a business requirement into a complete multi-step automation in seconds.",
      "A library of 10+ node types covering the work most teams need: triggers, actions, decisions, approvals, integrations and more.",
      "Automatic branching and decision logic, so the workflow handles real business rules instead of a single happy path.",
      "An auto-arranged canvas with clear colour bands, labelled decisions and visible end points, so the workflow reads like a process map.",
      "File and document inputs that let the assistant build from the material the user already has.",
      "Plain-English guidance when something needs changing, so the user can fix it without learning the engine's language.",
    ],
    architecture: {
      caption: "A sentence in. A complete, runnable automation out.",
      layers: [
        { label: "Describe", nodes: ["Plain English", "Files and documents"] },
        {
          label: "Design",
          nodes: ["AI workflow architect", "10+ node types", "Branch logic"],
        },
        {
          label: "Validate",
          nodes: ["Every node runnable", "Every path resolved"],
        },
        {
          label: "Visualise",
          nodes: ["Readable layout", "Clear decisions", "Defined end points"],
        },
        { label: "Run", nodes: ["A working automation"] },
      ],
    },
    decisions: [
      {
        title: "Guardrails make it trustworthy",
        body: "The assistant can only build with nodes the platform can run. That constraint is what makes the output reliable: every workflow it creates is a workflow the business can use.",
      },
      {
        title: "A workflow has to be readable",
        body: "A technically valid graph that looks like a pile of boxes has not solved anyone's problem. The layout, labels and colour bands are part of the product, because a process only gets adopted when people can understand it.",
      },
      {
        title: "Plain English at both ends",
        body: "The user describes the work in plain English, and the product answers in plain English when something needs attention. No internal vocabulary, no error codes, no support ticket.",
      },
    ],
    results: [
      {
        value: "End-to-end",
        label: "Automation from one sentence",
        note: "triggers, actions, decisions, approvals",
      },
      {
        value: "10+",
        label: "Node types, ready to use",
        note: "the building blocks of real business logic",
      },
      {
        value: "Minutes",
        label: "From an idea to a working workflow",
        note: "no technical skill required",
      },
      {
        value: "Zero",
        label: "Code the user has to write",
        note: "plain English in, working automation out",
      },
    ],
  },

  {
    slug: "ingskills",
    category: "Artificial Intelligence & Agentic AI",
    metaTitle: "InGSkills: Agentic AI Engineering Skills",
    metaDescription:
      "A library of 100+ agentic AI engineering playbooks covering orchestration, LLM cost control, retrieval, security and integrations, each ready for a new build.",
    updated: "2026-12-24",
    index: "11",
    title: "InGSkills",
    kicker: "The playbook behind 100+ agentic AI capabilities",
    summary:
      "A library of 100+ engineering skills for building agentic AI platforms: orchestration, cost control, retrieval, security, data and integrations. Each one is a self-contained playbook a team can drop into a new build and ship faster.",
    year: "2026",
    role: "Creator and systems architect",
    status: "In active use",
    featured: false,
    span: "narrow",
    stack: [
      "Agentic AI",
      "Platform engineering",
      "Reusable capabilities",
      "AI security",
    ],
    context:
      "Every serious AI platform relearns the same lessons: how to orchestrate agents, control cost, secure a gateway, index knowledge and keep a multi-tenant system from leaking. That judgment is usually trapped in one engineer's head or one project's code.",
    problem:
      "Most technical documentation explains how something works. It does not explain the constraint that forced the design, or how to apply the pattern when the next project looks different. A library that only teaches steps does not make the next build faster.",
    built: [
      "100+ engineering skills covering the full stack of an agentic platform: agent orchestration, LLM cost accounting, retrieval, integrations, security and data architecture.",
      "A consistent playbook for every skill: when to use it, the outcome it delivers, the constraint behind the design, a complete implementation and the rules that transfer.",
      "Four priority tiers that put the highest-leverage capabilities first, so a new platform starts with orchestration and cost control instead of niche details.",
      "Self-contained files with zero shared dependencies, so any capability can be dropped into any project and work on its own.",
      "Deep coverage of the areas that usually break AI platforms: gateway security, tamper-evident audit trails, partitioned audit data, rate limiting and failure isolation.",
    ],
    architecture: {
      caption:
        "Hard-won judgment, distilled into capabilities a team can deploy.",
      layers: [
        { label: "Experience", nodes: ["Real platform builds"] },
        {
          label: "Distil",
          nodes: ["Pattern + constraint", "Repeatable playbook"],
        },
        {
          label: "Library",
          nodes: ["100+ capabilities", "Four priority tiers"],
        },
        { label: "Deploy", nodes: ["One file", "Zero dependencies"] },
        {
          label: "Outcome",
          nodes: ["Faster launches", "Fewer repeated mistakes"],
        },
      ],
    },
    decisions: [
      {
        title: "Teach the judgment, not the steps",
        body: "Every pattern exists because something forced it: a cost ceiling, a security risk, a scale limit. Naming that constraint is what lets a team apply the capability correctly when their situation is not identical.",
      },
      {
        title: "Make every capability standalone",
        body: "A library is only useful if a team can take one piece without adopting the whole system. Each skill works on its own, so the value is immediate and the integration cost is zero.",
      },
      {
        title: "Lead with what matters most",
        body: "A flat list treats orchestration and a minor style choice as equally important. Priority tiers tell a team exactly what to build first, which is what turns a library into a launch advantage.",
      },
    ],
    results: [
      {
        value: "100+",
        label: "Reusable AI engineering playbooks",
        note: "orchestration, cost, retrieval, security",
      },
      {
        value: "Zero",
        label: "Integration work to use one",
        note: "self-contained by design",
      },
      {
        value: "Day one",
        label: "A proven starting point",
        note: "orchestration and cost control first",
      },
      {
        value: "Weeks",
        label: "Cut from every new platform build",
        note: "start from a proven playbook",
      },
    ],
  },

  {
    slug: "resume-evidence-reconciliation",
    category: "Artificial Intelligence & Agentic AI",
    metaTitle: "AI Resume Verification for Recruiters",
    metaDescription:
      "An AI resume screening engine that checks each candidate claim against public evidence, finds undersold strengths and gives recruiters a cited verdict.",
    updated: "2026-12-24",
    index: "12",
    title: "Hiring Intelligence",
    kicker: "Proof, not polish",
    summary:
      "A hiring intelligence engine that checks a candidate's claims against public evidence and surfaces the strengths their resume forgot to mention. Recruiters get a verdict they can defend, not a hunch.",
    year: "2026",
    role: "Design and delivery lead",
    status: "Ready for teams",
    featured: false,
    span: "narrow",
    stack: ["Hiring intelligence", "Evidence verification", "Explainable AI"],
    context:
      "Recruiters spend seconds on a resume, and the cost of a wrong hire lasts months. The information to make a better call is often public, but checking it by hand does not scale.",
    problem:
      "A resume is a marketing document. The product had to separate what a candidate claims from what the evidence supports, show exactly why, and do it without depending on a model's opinion.",
    built: [
      "A verification engine that checks every headline claim against public evidence and gives it a clear verdict with a citation.",
      "A strength finder that surfaces capabilities the candidate has but never wrote down, so strong applicants are not filtered out by a rushed resume.",
      "A recruiter-ready report with a readiness score and a credibility risk, both explained rather than asserted.",
      "Support for PDF, DOCX and text resumes, with an optional AI-written summary that never replaces the evidence.",
      "A zero-dependency mode that produces the full report offline, so the product works even when a model provider does not.",
    ],
    architecture: {
      caption: "Claims in. Evidence checked. A hiring decision that stands up.",
      layers: [
        { label: "Candidate", nodes: ["Resume", "Public evidence"] },
        { label: "Reconcile", nodes: ["Claim by claim", "Strength discovery"] },
        {
          label: "Verdict",
          nodes: ["Verified", "Overclaimed", "Undersold", "Stale"],
        },
        {
          label: "Report",
          nodes: ["Readiness score", "Credibility risk", "Citations"],
        },
        { label: "Decision", nodes: ["A hire you can defend"] },
      ],
    },
    decisions: [
      {
        title: "Evidence over opinion",
        body: "A model's confidence is not proof. Every verdict is computed from public evidence and cited back to its source, so a recruiter can see exactly why a claim stands or falls.",
      },
      {
        title: "Find what the resume missed",
        body: "The strongest candidate is not always the best writer. The engine looks for evidence of skills the resume never mentions, which turns a filter into a discovery tool.",
      },
      {
        title: "Never depend on the model",
        body: "The core product runs with no AI provider at all. The model can improve the explanation, but the verdict has to stand on its own, which keeps the product fast, private and dependable.",
      },
    ],
    results: [
      {
        value: "100%",
        label: "Verdicts backed by cited evidence",
        note: "no unauditable opinions",
      },
      {
        value: "4",
        label: "Verdict classes",
        note: "verified, overclaimed, undersold, stale",
      },
      {
        value: "Seconds",
        label: "From resume to hiring verdict",
        note: "no manual searching",
      },
      {
        value: "Private",
        label: "Runs entirely offline",
        note: "candidate data never leaves your environment",
      },
    ],
    screenshot: {
      src: "/projects/resume-evidence-reconciliation.webp",
      alt: "Hiring report scoring a sample candidate on readiness, risk and evidence",
    },
  },

  {
    slug: "loopr-finance-dashboard",
    category: "Full-Stack Applications",
    metaTitle: "Loopr: Financial Analytics Dashboard",
    metaDescription:
      "A financial analytics dashboard that brings balances, transactions, reporting and alerts into one workspace, with filters, shareable views and custom exports.",
    updated: "2026-12-24",
    index: "13",
    title: "Loopr Finance",
    kicker: "Every number, one decision-ready view",
    summary:
      "A financial command centre that brings balances, transactions, reporting and alerts into one workspace. Filter it, share it, export it, and walk into the meeting with the answer already on screen.",
    year: "2026",
    role: "Design and delivery lead",
    status: "Delivered",
    featured: false,
    span: "narrow",
    stack: [
      "Financial analytics",
      "Reporting automation",
      "Secure SaaS",
      "Data visualisation",
    ],
    context:
      "Finance teams have the data. What they lack is a fast way to turn it into an answer: a view they can filter, a report they can share, and a signal that something needs attention before month end.",
    problem:
      "A finance dashboard is only useful if the numbers can be trusted and the views can be acted on. That meant real filtering, real exports, real security and alerts that come from the data itself, not a static mock.",
    built: [
      "A live financial picture: cash position, receivables, payables and projected balance in one view.",
      "A transaction workspace with instant search, sorting, date and amount filters, and views you can send to a colleague.",
      "A custom report builder: choose columns, save a preset, preview the result and export exactly the view on screen.",
      "An analytics view with period-over-period trends and per-person comparisons, built for the questions finance teams ask.",
      "An alert inbox generated from the data itself: large transactions and monthly summaries arrive without anyone wiring them up.",
      "A security model with short-lived access and rotating sessions, so a stolen credential does not become a standing risk.",
    ],
    architecture: {
      caption: "Transactions in. A complete financial picture out.",
      layers: [
        {
          label: "Money",
          nodes: ["Balances", "Transactions", "Counterparties"],
        },
        {
          label: "Workspace",
          nodes: ["Search", "Filters", "Shareable views"],
        },
        {
          label: "Reporting",
          nodes: ["Custom exports", "Presets", "Live preview"],
        },
        { label: "Insight", nodes: ["Trends", "Comparisons", "Alerts"] },
        { label: "Decision", nodes: ["A clear answer, fast"] },
      ],
    },
    decisions: [
      {
        title: "Every view is shareable",
        body: "A filter that cannot be sent to a colleague is a dead end. Putting the view in the URL means the address bar becomes the share button, and the conversation starts from the same numbers.",
      },
      {
        title: "Export exactly what you see",
        body: "Reports are only useful if they match the decision on screen. The export follows the current filters, sort and columns, so the meeting and the spreadsheet never disagree.",
      },
      {
        title: "Security that expires by default",
        body: "Long-lived sessions are a quiet liability. Short access tokens and rotating refresh sessions mean a stolen credential has a short life and a loud failure, not an open door.",
      },
    ],
    results: [
      {
        value: "One",
        label: "Workspace for the whole financial picture",
        note: "cash, spend, trends, alerts",
      },
      {
        value: "One click",
        label: "Reports that match the view on screen",
        note: "filtered, sorted, ready to share",
      },
      {
        value: "Every",
        label: "View shareable in one click",
        note: "send the exact view to a colleague",
      },
      {
        value: "Live",
        label: "Alerts from the data",
        note: "no manual notification setup",
      },
    ],
    screenshot: {
      src: "/projects/loopr-finance-dashboard.webp",
      alt: "Loopr Finance dashboard with balance cards and an income and expenses chart",
    },
    links: [
      {
        label: "Explore the project",
        href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/Finance",
      },
    ],
  },

  {
    slug: "iloveai",
    category: "SaaS & Product Development",
    metaTitle: "iLoveAI: Multi-Agent AI SaaS Platform",
    metaDescription:
      "iLoveAI is a multi-agent AI SaaS platform on Next.js and FastAPI, with specialised agents for travel, tax, careers, wellness and shopping, each traced.",
    updated: "2026-12-24",
    index: "14",
    title: "iLoveAI",
    kicker: "Specialised AI agents for everyday decisions",
    summary:
      "A SaaS platform of purpose-built AI agents. Each one solves a single real problem end to end, combining live public data with transparent reasoning, and returns a decision you can act on instead of a wall of text.",
    year: "2026",
    role: "Product and engineering",
    status: "Five agents live in the platform",
    featured: false,
    span: "narrow",
    stack: [
      "Agentic AI",
      "Multi-agent SaaS",
      "Live data integration",
      "Explainable AI",
      "Usage-based billing",
    ],
    context:
      "General chatbots answer everything and commit to nothing. People planning a trip, a tax payment or a career move need a specific answer, built from real data, that they can check.",
    problem:
      "An AI answer is only useful if it can be trusted. The platform had to ground every result in live data, keep the numbers out of the language model's hands, explain how each conclusion was reached, and keep working when an outside data source is slow or down.",
    built: [
      "Travel Budget Planner: live points of interest and a 7-day weather forecast become a weather-aware, day-by-day itinerary with a budget and backup plans.",
      "Freelancer Tax Planner: 2026 federal, self-employment and state estimates with a quarterly payment schedule.",
      "Career Coach: upload a resume for role matching, skill-gap analysis, ATS scoring and realistic career-pivot paths.",
      "The Ethical Brew and Mood & Weather Wellness: an instant ethical rating for any food brand, and personal weather-mood patterns with privacy redaction built in.",
      "A shared platform underneath: accounts, free starter credits, metered runs and a step-by-step trace saved with every result.",
    ],
    architecture: {
      caption: "A question in. A traceable decision out.",
      layers: [
        { label: "User", nodes: ["Goal", "Documents", "Preferences"] },
        {
          label: "Agents",
          nodes: ["Travel", "Tax", "Career", "Wellness", "Ethical shopping"],
        },
        {
          label: "Live data",
          nodes: ["Maps", "Weather", "Food database", "Tax rates"],
        },
        {
          label: "Reasoning",
          nodes: ["Deterministic scoring", "Narrative writer", "Run trace"],
        },
        { label: "Result", nodes: ["A decision you can act on"] },
      ],
    },
    tech: {
      caption:
        "A typed API, a modern web app and guardrails on every model call.",
      layers: [
        { label: "Web", nodes: ["Next.js", "React", "TypeScript"] },
        { label: "API", nodes: ["Python", "FastAPI"] },
        { label: "AI", nodes: ["Gemini", "Prompt caching", "Output caps"] },
        { label: "Data", nodes: ["PostgreSQL", "Redis"] },
        { label: "Delivery", nodes: ["Docker", "GitHub Actions"] },
      ],
    },
    decisions: [
      {
        title: "The model writes, the code decides",
        body: "Every verdict, score and schedule is computed from real data in plain code. The language model only writes the explanation around it, so it can never change a number or a recommendation.",
      },
      {
        title: "Degrade, never fail",
        body: "Each outside data source has a real-world fallback. When a provider is slow or down, the run completes with a visible note instead of an error.",
      },
      {
        title: "Cost guardrails from day one",
        body: "Prompts are trimmed, outputs are capped and repeated explanations are served from cache, so the platform stays affordable as usage grows.",
      },
    ],
    results: [
      {
        value: "5",
        label: "Specialised agents live",
        note: "one more in development",
      },
      {
        value: "100%",
        label: "Results with a full trace",
        note: "every source and step shown",
      },
      {
        value: "0",
        label: "Numbers written by the model",
        note: "deterministic by design",
      },
      {
        value: "Free",
        label: "Starter credits for every account",
        note: "metered runs after that",
      },
    ],
  },

  {
    slug: "b2b-lead-intelligence",
    category: "Data Analytics & Machine Learning",
    metaTitle: "B2B Lead Intelligence Pipeline",
    metaDescription:
      "A resumable Python and Playwright pipeline that profiled, rebuilt and enriched a 51,532-row B2B lead list, ending in a costed buy-versus-build recommendation.",
    updated: "2026-12-24",
    index: "15",
    title: "B2B Lead Intelligence Pipeline",
    kicker: "A stale lead list turned into a sales asset",
    summary:
      "A resumable enrichment pipeline for a B2B sales team. It profiled a 51,532-row lead list, rebuilt it into a clean, fixed schema, enriched it in quality-checked batches, and ended with a costed recommendation on the fastest route to a complete dataset.",
    year: "2026",
    role: "Data engineering and analysis",
    status: "Pipeline and recommendation delivered",
    featured: false,
    span: "narrow",
    stack: [
      "Data pipeline",
      "Data quality",
      "Lead enrichment",
      "Web data extraction",
      "Vendor evaluation",
    ],
    context:
      "A sales team held a large professional-network lead list that had not been refreshed in years. Titles, companies and contact routes had drifted, so the list could not support a new outbound campaign.",
    problem:
      "Enriching tens of thousands of records is easy to start and hard to finish. The work needed a reliable structure, checks that stop bad data at the door, batches that can resume after a failure, and an honest measure of what free collection could achieve before weeks were spent on it.",
    built: [
      "A column-by-column profile of the source data, showing exactly which fields were complete and which were missing.",
      "A fixed 92-column target schema with a stable record key, so every downstream step works on the same shape.",
      "Region-sorted batches of 1,000 records, processed by a resumable orchestrator that picks up where it stopped.",
      "An integrity gate and a quality validator that block a batch before bad data can spread.",
      "A measured feasibility study and a costed buy-versus-build vendor shortlist, handed over as a clear decision.",
    ],
    architecture: {
      caption: "A stale list in. A clean, decision-ready dataset out.",
      layers: [
        { label: "Source", nodes: ["51,532 leads", "62 raw columns"] },
        { label: "Profile", nodes: ["Completeness", "Duplicates", "Gaps"] },
        { label: "Rebuild", nodes: ["92-column schema", "Stable record keys"] },
        {
          label: "Enrich",
          nodes: ["Region batches", "Company lookup", "Resumable runs"],
        },
        { label: "Assure", nodes: ["Integrity gate", "Quality validator"] },
        {
          label: "Decide",
          nodes: ["Feasibility measured", "Costed vendor shortlist"],
        },
      ],
    },
    tech: {
      caption: "Python end to end, built to stop and resume safely.",
      layers: [
        { label: "Processing", nodes: ["Python", "pandas"] },
        {
          label: "Collection",
          nodes: ["Playwright", "Async HTTP", "Text extraction"],
        },
        { label: "Quality", nodes: ["Integrity checks", "Validation rules"] },
        { label: "Output", nodes: ["Formatted Excel workbooks"] },
      ],
    },
    decisions: [
      {
        title: "Fix the shape before the content",
        body: "Enriching a messy table multiplies the mess. Freezing one clean schema first meant every batch, check and export spoke the same language.",
      },
      {
        title: "Gate every batch",
        body: "A single malformed batch can poison a whole dataset. Each batch passes an integrity gate before it is accepted, so problems are caught at the size of a thousand rows, not fifty thousand.",
      },
      {
        title: "Measure, then decide",
        body: "Instead of assuming free collection would scale, the pipeline measured it. The result turned an open-ended effort into a clear, costed choice between building further and buying the data.",
      },
    ],
    results: [
      {
        value: "51,532",
        label: "Lead records profiled and restructured",
        note: "62 columns in",
      },
      {
        value: "92",
        label: "Columns in the clean target schema",
        note: "one stable record key",
      },
      { value: "52", label: "Resumable batches", note: "1,000 records each" },
      {
        value: "1",
        label: "Costed buy-versus-build recommendation",
        note: "handed to the decision-maker",
      },
    ],
  },

  {
    slug: "pulse-uptime-monitoring",
    category: "Full-Stack Applications",
    metaTitle: "Pulse: Website Availability Monitoring",
    metaDescription:
      "Pulse is an ASP.NET Core uptime monitoring app: scheduled checks on websites and services, outages confirmed before alerting and a dashboard per organisation.",
    updated: "2026-12-24",
    index: "16",
    title: "Pulse",
    kicker: "Know about the outage before your customers do",
    summary:
      "A multi-tenant website availability monitor. It probes websites and services on a schedule, confirms a real outage before anyone is alerted, emails the team when it opens and closes, and shows uptime that reflects real downtime.",
    year: "2026",
    role: "Design and development",
    status: "MVP complete",
    featured: false,
    span: "narrow",
    stack: [
      "Uptime monitoring",
      "Alerting",
      "Multi-tenant SaaS",
      "Operations dashboard",
    ],
    context:
      "When a website goes down, the first person to notice is too often a customer. Small teams need monitoring that is simple to set up, honest about uptime and quiet until something is genuinely wrong.",
    problem:
      "Naive monitors cry wolf: one slow response pages the whole team. The system had to tell a blip from an outage, keep every organisation's data private, and answer the first question at a glance: do I need to worry right now?",
    built: [
      "Scheduled checks for websites and network services, with every probe result recorded.",
      "Outage confirmation: a failure only becomes an outage after it repeats past the check's threshold, so a single blip pages nobody.",
      "Email alerts to the whole organisation when an outage opens and when it closes.",
      "A dashboard that leads with what needs attention, and a detail page per check with duration-based uptime and outage history.",
      "Organisations as tenants, each seeing only its own data, plus a read-only public demo that shows the failure story on every visit.",
    ],
    architecture: {
      caption: "Targets in. Confirmed outages and honest uptime out.",
      layers: [
        { label: "Targets", nodes: ["Websites", "Network services"] },
        { label: "Monitor", nodes: ["Scheduler", "Probes", "Results log"] },
        {
          label: "Judgement",
          nodes: ["Confirmation threshold", "Outage lifecycle"],
        },
        { label: "Alert", nodes: ["Opened email", "Closed email"] },
        { label: "Insight", nodes: ["Status dashboard", "Uptime history"] },
      ],
    },
    tech: {
      caption:
        "One .NET application with a background monitor and a web dashboard.",
      layers: [
        { label: "Web", nodes: ["ASP.NET Core MVC", "Identity"] },
        { label: "Engine", nodes: [".NET 10", "Background scheduler"] },
        { label: "Data", nodes: ["Entity Framework Core", "PostgreSQL"] },
        { label: "Delivery", nodes: ["Docker", "SMTP email"] },
      ],
    },
    decisions: [
      {
        title: "Confirm before you alarm",
        body: "Alert fatigue makes teams ignore the alert that matters. Requiring a failure to repeat before it becomes an outage keeps every message meaningful.",
      },
      {
        title: "Uptime measured in time, not checks",
        body: "Counting failed checks flatters the numbers. Measuring the actual duration of each outage gives a figure the business can rely on.",
      },
      {
        title: "Isolation as the foundation",
        body: "Every organisation is a tenant from the first line of code, so one customer's checks, outages and alerts can never appear in another's view.",
      },
    ],
    results: [
      {
        value: "2",
        label: "Kinds of target monitored",
        note: "websites and network services",
      },
      {
        value: "0",
        label: "Alerts from a single blip",
        note: "outages are confirmed first",
      },
      {
        value: "Per org",
        label: "Fully isolated workspaces",
        note: "multi-tenant by design",
      },
      {
        value: "1 glance",
        label: "To know if anything needs attention",
        note: "status-first dashboard",
      },
    ],
    links: [
      {
        label: "Explore the project",
        href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/Pulse",
      },
    ],
  },

  {
    slug: "skybook-airline-reservation",
    category: "Software Engineering & Database Systems",
    metaTitle: "SkyBook: Airline Reservation System",
    metaDescription:
      "SkyBook is a flight booking system with live seat maps, multi-passenger booking, cancellations and an admin area, built on Python, Flask and SQLite.",
    updated: "2026-12-24",
    index: "17",
    title: "SkyBook",
    kicker: "Pick a seat. Nobody else can take it.",
    summary:
      "A complete airline reservation system. Travellers search flights, choose seats on a cabin map and book for up to six people; admins manage flights, passenger lists and income. The database itself guarantees a seat can never be sold twice.",
    year: "2026",
    role: "Design and development",
    status: "Working demo",
    featured: false,
    span: "narrow",
    stack: [
      "Reservation system",
      "Database integrity",
      "Accessible UI",
      "Admin operations",
    ],
    context:
      "Booking is where software meets money and trust. A traveller expects to see real availability, choose a seat and know it is theirs, while the airline needs a clear view of every flight.",
    problem:
      "Two people clicking the same seat at the same moment is the classic booking failure. The system had to make double-booking impossible, keep availability accurate after cancellations, and stay usable with a mouse, a finger or a keyboard.",
    built: [
      "Flight search by city and date, with live seats left on every result.",
      "A cabin seat map that works with mouse, touch and keyboard, for up to six passengers per booking.",
      "Double-booking prevention enforced by the database, not just the page.",
      "Self-service cancellation up to two hours before departure, which returns the seats to sale.",
      "An admin area for adding and cancelling flights, passenger lists and income, with hashed passwords and protected forms throughout.",
    ],
    architecture: {
      caption: "A search in. A guaranteed seat out.",
      layers: [
        { label: "Traveller", nodes: ["Search", "Seat map", "My trips"] },
        {
          label: "Booking",
          nodes: ["Seat hold", "Passenger details", "Cancellation"],
        },
        { label: "Rules", nodes: ["One seat, one booking", "2-hour cut-off"] },
        { label: "Admin", nodes: ["Flights", "Passenger lists", "Income"] },
        { label: "Data", nodes: ["Flights", "Seats", "Bookings", "Users"] },
      ],
    },
    tech: {
      caption: "A lean server-rendered stack with integrity in the database.",
      layers: [
        { label: "Web", nodes: ["Flask", "Jinja templates", "HTML and CSS"] },
        {
          label: "Security",
          nodes: ["Hashed passwords", "Form protection", "Admin guard"],
        },
        { label: "Data", nodes: ["SQLite", "Unique seat constraint"] },
      ],
    },
    decisions: [
      {
        title: "Let the database say no",
        body: "Checks in the page can race. A uniqueness rule in the database cannot, so two simultaneous bookings for one seat always end with exactly one winner.",
      },
      {
        title: "No JavaScript required",
        body: "The whole journey works as plain pages, so it loads fast, works everywhere and stays fully usable with a keyboard.",
      },
      {
        title: "Cancellations put seats back",
        body: "A cancelled seat is revenue only if it can be sold again. Freeing it immediately keeps availability honest for the next traveller.",
      },
    ],
    gallery: [
      {
        src: "/projects/skybook-seats.webp",
        alt: "SkyBook cabin seat map for a Dubai to Mumbai flight",
        caption: "Choose up to six seats on the cabin map.",
      },
    ],
    results: [
      {
        value: "0",
        label: "Double-booked seats possible",
        note: "enforced by the database",
      },
      {
        value: "6",
        label: "Passengers per booking",
        note: "seats chosen on the map",
      },
      {
        value: "3",
        label: "Ways to pick a seat",
        note: "mouse, touch and keyboard",
      },
      {
        value: "2 h",
        label: "Self-service cancellation cut-off",
        note: "seats return to sale",
      },
    ],
    screenshot: {
      src: "/projects/skybook-airline-reservation.webp",
      alt: "SkyBook flight search showing routes from Dubai with prices and seats left",
    },
    links: [
      {
        label: "Explore the project",
        href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/airline-reservation",
      },
    ],
  },

  {
    slug: "parksecure",
    category: "Data Analytics & Machine Learning",
    metaTitle: "ParkSecure: Number Plate Recognition Gate",
    metaDescription:
      "ParkSecure reads number plates with OpenCV and Tesseract OCR, checks them against registered vehicles and keeps a gate entry log for a housing society.",
    updated: "2026-12-24",
    index: "18",
    title: "ParkSecure",
    kicker: "The gate that reads the plate",
    summary:
      "A gate entry system for a housing society. It reads vehicle number plates from a camera or an uploaded image, checks them against registered vehicles, and keeps a complete entry log, with separate access for admins, managers and security guards.",
    year: "2025",
    role: "Project team",
    status: "Working prototype",
    featured: false,
    span: "narrow",
    stack: ["Computer vision", "OCR", "Access control", "Role-based access"],
    context:
      "Most residential gates still run on a paper register. Guards copy plate numbers by hand, unknown vehicles go unrecorded, and nobody can search who came in last Tuesday.",
    problem:
      "The system had to turn a photo of a moving car into a reliable plate number, decide in seconds whether the vehicle belongs, and give each role exactly the controls it needs.",
    built: [
      "Plate reading from a webcam or an uploaded image, using computer vision to find the plate and OCR to read it.",
      "Instant matching against registered owners and vehicles.",
      "An entry log with separate views for registered plates and unknown vehicles.",
      "Role-based logins for super admin, manager and security guard.",
      "Owner and vehicle management, so the register stays current without paperwork.",
    ],
    architecture: {
      caption: "A car at the gate. A logged, verified entry.",
      layers: [
        { label: "Capture", nodes: ["Webcam", "Image upload"] },
        { label: "Vision", nodes: ["Plate detection", "Text recognition"] },
        { label: "Check", nodes: ["Registered vehicles", "Unknown vehicles"] },
        { label: "Record", nodes: ["Entry log", "Owner register"] },
        { label: "Access", nodes: ["Admin", "Manager", "Guard"] },
      ],
    },
    tech: {
      caption: "Python computer vision behind a simple web app.",
      layers: [
        { label: "Web", nodes: ["Flask", "HTML templates"] },
        { label: "Vision", nodes: ["OpenCV", "Tesseract OCR"] },
        { label: "Data", nodes: ["SQLite", "pandas"] },
      ],
    },
    decisions: [
      {
        title: "Log the unknowns",
        body: "The vehicles that matter most are the ones nobody registered. Recording them separately turns the gate into a security tool, not just a convenience.",
      },
      {
        title: "Roles match the real gate",
        body: "Guards need speed, managers need the register, admins need control. Three roles keep each screen simple and each permission deliberate.",
      },
      {
        title: "Camera or photo",
        body: "Supporting both a live camera and an uploaded image means the system works at a staffed gate and as a quick check from a phone photo.",
      },
    ],
    results: [
      { value: "3", label: "Access roles", note: "admin, manager, guard" },
      { value: "2", label: "Capture modes", note: "live camera or photo" },
      {
        value: "Every",
        label: "Entry logged automatically",
        note: "no paper register",
      },
      {
        value: "Instant",
        label: "Registered or unknown decision",
        note: "at the gate",
      },
    ],
    links: [
      {
        label: "Explore the project",
        href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/parksecure",
      },
    ],
  },

  {
    slug: "learning-management-platform",
    category: "Full-Stack Applications",
    metaTitle: "Learning Management Platform (PHP)",
    metaDescription:
      "An online learning platform built with PHP, CodeIgniter and MySQL: courses, quizzes, timed assessments, live sessions and Stripe payments for three roles.",
    updated: "2026-12-24",
    index: "19",
    title: "Learning Management Platform",
    kicker: "Courses, assessments and live classes in one place",
    summary:
      "An online learning platform with separate areas for admins, instructors and students. Courses, lessons, quizzes and payments run in one system, extended with assessments, live sessions, user groups, timed courses and message attachments.",
    year: "2024",
    role: "Project team",
    status: "Delivered",
    featured: false,
    span: "narrow",
    stack: [
      "E-learning",
      "Role-based platform",
      "Online payments",
      "Assessments",
    ],
    context:
      "Institutions moving teaching online need more than video links. They need courses, tests, payments and communication in one place, with each person seeing only what their role requires.",
    problem:
      "A catalogue of videos is not a course. The platform had to support structured learning, fair assessment, live teaching and paid enrolment, and stay manageable for staff who are not technical.",
    built: [
      "Separate admin, instructor and student areas, each with its own tools.",
      "Courses built from lessons and quizzes, with payments for paid enrolment.",
      "Assessments and timed courses and quizzes for structured, fair evaluation.",
      "Live sessions and user groups for teaching cohorts together.",
      "Messaging with attachments between students and instructors, plus admin, user and developer guides.",
    ],
    architecture: {
      caption: "One platform for teaching, testing and enrolment.",
      layers: [
        { label: "People", nodes: ["Admin", "Instructor", "Student"] },
        { label: "Learning", nodes: ["Courses", "Lessons", "Live sessions"] },
        {
          label: "Evaluation",
          nodes: ["Quizzes", "Assessments", "Timed tests"],
        },
        { label: "Business", nodes: ["Payments", "User groups", "Messaging"] },
      ],
    },
    tech: {
      caption: "A classic, dependable PHP stack.",
      layers: [
        { label: "Web", nodes: ["PHP", "CodeIgniter 3"] },
        { label: "Data", nodes: ["MySQL"] },
        { label: "Services", nodes: ["Stripe", "YouTube", "Vimeo"] },
      ],
    },
    decisions: [
      {
        title: "Extend a proven core",
        body: "Rebuilding enrolment, video and payments from scratch adds risk without adding value. Building on a proven learning core left the effort for the features institutions were missing.",
      },
      {
        title: "Assessment needs a clock",
        body: "An untimed quiz measures patience, not knowledge. Timed courses and quizzes make evaluation fair and comparable.",
      },
      {
        title: "Teach groups, not just individuals",
        body: "Real classes run in cohorts. User groups and live sessions let an instructor teach a batch together instead of one learner at a time.",
      },
    ],
    results: [
      {
        value: "3",
        label: "Role-based areas",
        note: "admin, instructor, student",
      },
      {
        value: "5",
        label: "Capabilities added to the platform",
        note: "assessments to attachments",
      },
      {
        value: "1",
        label: "Place for courses, tests and payments",
        note: "no separate tools",
      },
      {
        value: "Live",
        label: "Classes alongside recorded lessons",
        note: "cohort teaching",
      },
    ],
  },
  {
    slug: "portfolio-platform",
    category: "Software Engineering & Database Systems",
    metaTitle: "Portfolio: Technical SEO and AI Search",
    metaDescription:
      "This portfolio's own engineering: Next.js on Vercel, structured data, IndexNow, llms.txt and SEO checks on every release; phone blocking time cut about 10x.",
    updated: "2026-12-31",
    index: "20",
    title: "Portfolio Platform",
    kicker: "Technical SEO and AI-search discovery, engineered in",
    summary:
      "This website, built and run as a product. A Next.js site on Vercel with a live 3D studio, structured data for search and AI assistants, automatic IndexNow submission, and a release pipeline that checks every page before it reaches production.",
    year: "2026",
    role: "Design, engineering and operations",
    status: "Live",
    featured: false,
    span: "narrow",
    stack: [
      "Technical SEO",
      "Web performance",
      "Structured data",
      "Website operations",
    ],
    context:
      "A portfolio only helps if the right people find it and can act on it. Recruiters and clients search by name and by skill, increasingly through AI assistants, and they open it on phones as often as on desktops.",
    problem:
      "A rich 3D site is heavy on phones, search engines need clean signals to understand who the site is about, and every content change risks breaking a canonical, a link or structured data without anyone noticing.",
    built: [
      "A static Next.js site whose every page has one canonical URL, one main heading, Open Graph data and JSON-LD for the person, the site, articles and FAQs.",
      "Phone visitors on inner pages get a still of the 3D studio instead of loading the scene, which keeps the design and removes most of the weight.",
      "IndexNow submission to Bing after each production deploy, for exactly the pages that changed.",
      "/llms.txt and /llms-full.txt generated from the same content as the pages, so AI assistants read the same facts visitors do.",
      "An SEO check in CI before release and again against the live site after each deploy: robots.txt, sitemap, canonicals, headings, structured data, internal links and text the site must never publish.",
      "Built and maintained with Claude Code under a written project rulebook that is public in the repository.",
    ],
    architecture: {
      caption: "Content in, checked pages out.",
      layers: [
        {
          label: "Content",
          nodes: ["Profile", "Case studies", "Expertise", "Articles"],
        },
        {
          label: "Site",
          nodes: ["Static pages", "3D studio", "Structured data"],
        },
        { label: "Discovery", nodes: ["Sitemap", "IndexNow", "llms.txt"] },
        { label: "Quality", nodes: ["CI checks", "Live checks", "Lighthouse"] },
      ],
    },
    tech: {
      caption: "A static site with its checks in the pipeline.",
      layers: [
        {
          label: "Web",
          nodes: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        },
        { label: "Scene", nodes: ["three.js", "WebP stills for phones"] },
        { label: "Delivery", nodes: ["Vercel", "GitHub Actions", "IndexNow"] },
        {
          label: "Quality",
          nodes: ["Playwright", "Lighthouse", "Node test runner"],
        },
      ],
    },
    decisions: [
      {
        title: "Keep the design, drop the weight",
        body: "Phones on inner pages show a still cut from the live scene. The room still loads on the home page and on desktop, so nothing a visitor sees is lost.",
      },
      {
        title: "One source for every fact",
        body: "Pages, structured data, llms.txt and the CV are all built from the same content files, so search engines, AI assistants and people never get different stories.",
      },
      {
        title: "Check before and after release",
        body: "A pull request cannot reach production with a broken canonical, link or sitemap, and the live site is checked again after every deploy.",
      },
    ],
    results: [
      {
        value: "~10x",
        label: "Less blocking time on phone inner pages",
        note: "about 10.5 s to 1.1 s, Lighthouse",
      },
      {
        value: "73–77",
        label: "Lighthouse mobile performance, inner pages",
        note: "from 68–70",
      },
      {
        value: "100",
        label: "Lighthouse SEO and accessibility",
        note: "every page measured",
      },
      {
        value: "36",
        label: "Pages checked on every release",
        note: "before and after deploy",
      },
    ],
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/Port1",
      },
    ],
    screenshot: {
      src: "/projects/portfolio-platform.webp",
      alt: "The portfolio home page at desktop width: Shabbir Ezzuddin's AI engineer introduction over the illustrated 3D studio",
    },
  },
];

/** The Work page library, in this order. */
export const projectCategories: ProjectCategory[] = [
  "Artificial Intelligence & Agentic AI",
  "Enterprise Automation",
  "SaaS & Product Development",
  "Full-Stack Applications",
  "Data Analytics & Machine Learning",
  "Software Engineering & Database Systems",
];

export const sideProjects: SideProject[] = [
  {
    name: "Career Coach Agent",
    category: "Artificial Intelligence & Agentic AI",
    blurb:
      "A personal career strategist that turns a goal into a plan, with an AI agent that guides the next step.",
    stack: "Python · LLM agents",
    href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/Career-Coach-Agent",
  },
  {
    name: "NLP Resume Screening Engine",
    category: "Artificial Intelligence & Agentic AI",
    blurb:
      "Ranks candidates against a job description in seconds, reading PDF, DOCX, text and CSV.",
    stack: "Python · Sentence-Transformers · Streamlit · SQLite",
    href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/AI-Powered-Resume-Screening-System",
  },
  {
    name: "Resume Keyword Matcher",
    category: "Artificial Intelligence & Agentic AI",
    blurb:
      "Screens PDF and Word resumes against the skills a role needs, so recruiters start with the strongest matches.",
    stack: "Python · PDF and DOCX parsing",
    href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/Resume-Keyword-Matcher",
  },
  {
    name: "BookVerse",
    category: "Full-Stack Applications",
    blurb:
      "A book rental and purchase platform: catalogue by genre, rentals with pickup scheduling, reviews, wishlists and an AI reading assistant. In active development.",
    stack: "React · TypeScript · Express · PostgreSQL · Drizzle",
    href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/BookFlow",
  },
  {
    name: "Stock-Market Data Pipeline",
    category: "Data Analytics & Machine Learning",
    blurb:
      "Turns live market data into clean, analysis-ready intelligence, automatically.",
    stack: "Python · Alpha Vantage · MySQL",
    href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/Stock-Market-Data-Collector",
  },
  {
    name: "Salary Prediction",
    category: "Data Analytics & Machine Learning",
    blurb:
      "Estimates employee salaries from role, company and location data, backed by a full exploratory analysis.",
    stack: "Python · XGBoost · pandas",
    href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/Glassdoor-Salary-Prediction",
  },
  {
    name: "Heart Disease Risk Assessment",
    category: "Data Analytics & Machine Learning",
    blurb:
      "Scores heart disease risk with an ensemble of models, served through a simple web form.",
    stack: "Python · scikit-learn ensemble · Flask",
    href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/Heart-Disease-Prediction-System",
  },
  {
    name: "Loan Eligibility Prediction",
    category: "Data Analytics & Machine Learning",
    blurb:
      "Predicts loan eligibility with a voting ensemble, balanced for fair results on uneven data.",
    stack: "Python · Voting classifier · SMOTE",
    href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/Loan-Prediction-ML-Model",
  },
  {
    name: "Rental Price Estimation",
    category: "Data Analytics & Machine Learning",
    blurb:
      "Estimates fair property rents from listing features using ensemble regression.",
    stack: "Python · Ensemble regression",
    href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/House-Rent-Prediction",
  },
  {
    name: "Job Placement Prediction",
    category: "Data Analytics & Machine Learning",
    blurb:
      "Predicts MBA placement outcomes from academic and work history, with a web app for instant answers.",
    stack: "Python · Logistic regression · Flask",
    href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/MBA-Job-Placement-Prediction",
  },
  {
    name: "Car Price Prediction",
    category: "Data Analytics & Machine Learning",
    blurb:
      "Prices used cars from their specifications with an artificial neural network.",
    stack: "Python · Neural network",
    href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/Car-Price-Prediction-ANN",
  },
  {
    name: "Text Sentiment Analysis",
    category: "Data Analytics & Machine Learning",
    blurb: "Turns public opinion into a measurable sentiment signal, at scale.",
    stack: "Python · NLTK",
    href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/Text-Sentiment-Analysis",
  },
  {
    name: "Food Delivery DBMS",
    category: "Software Engineering & Database Systems",
    blurb:
      "The data backbone for a delivery marketplace: orders, riders, restaurants and settlement in one system.",
    stack: "SQL · Database design",
    href: "https://github.com/Shabbir-Ezzuddin-Malegaonwala/Food-Delivery-DBMS",
  },
];

export const featuredWork = caseStudies.filter((c) => c.featured);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
