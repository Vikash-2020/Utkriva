import type { ScreenId } from "@/components/mock/screens";

export type Service = {
  slug: string;
  number: string;
  title: string;
  /** Title used for <title> and search intent. */
  seoTitle: string;
  short: string;
  intro: string;
  screen: ScreenId;
  device: "phone" | "desktop";
  deliverables: string[];
  goodFor: string[];
  examples: string[];
  relatedWork: string[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "ai-apps-agents",
    number: "01",
    title: "AI apps & agents",
    seoTitle: "AI app and AI agent development",
    short:
      "Assistants, agents, semantic search and summarisation, built into products people actually use.",
    intro:
      "We put AI where it earns its place: inside a product, doing a job a person would otherwise do slowly. Retrieval over your documents, agents that take actions with tools, summarisation, classification and the evaluation that proves any of it is better.",
    screen: "docusense",
    device: "desktop",
    deliverables: [
      "AI assistants and chat over your own documents (RAG)",
      "Agents that call tools and APIs to complete tasks",
      "Semantic search, summarisation and extraction",
      "Evaluation harnesses that measure answer quality",
      "Model selection, cost control and guardrails",
    ],
    goodFor: [
      "Startups adding an AI feature to an existing product",
      "Teams drowning in documents, tickets or transcripts",
      "Founders validating an AI-first product idea",
    ],
    examples: ["DocuSense: grounded, cited answers", "WayFinder: reels to routes", "BrieflyTube: video to summary"],
    relatedWork: ["docusense", "wayfinder", "brieflytube"],
    faq: [
      {
        q: "Will our data be used to train someone else's model?",
        a: "We design around your data policy: provider settings that disable training, private deployments where needed, and nothing leaves your infrastructure that you have not agreed to.",
      },
      {
        q: "How do you know the AI is actually good?",
        a: "We build an evaluation set from your real questions before we tune anything, then measure every change against it. It is the same discipline we use on frontier model programmes.",
      },
    ],
  },
  {
    slug: "android-apps",
    number: "02",
    title: "Android & mobile apps",
    seoTitle: "Android and mobile app development",
    short: "Native-quality mobile apps, taken from sketch to the Play Store and kept healthy after launch.",
    intro:
      "We have shipped our own app to the Play Store and grown it past 500 installs, so we know the whole road: design, build, store listing, reviews, updates. We build apps that open fast, explain themselves and keep working offline when they should.",
    screen: "briefly",
    device: "phone",
    deliverables: [
      "Android apps, and cross-platform apps when iOS is needed too",
      "UI and UX design for small screens",
      "Backend, APIs and admin panels",
      "Play Store listing, release and update pipeline",
      "Analytics, crash reporting and post-launch support",
    ],
    goodFor: [
      "Startups launching a first mobile product",
      "Businesses moving a manual process onto phones",
      "Teams with a web product that needs a companion app",
    ],
    examples: ["BrieflyTube: live, 500+ installs", "Smart Attendance: in build"],
    relatedWork: ["brieflytube", "smart-attendance"],
    faq: [
      {
        q: "Native Android or cross-platform?",
        a: "If you only need Android, native gives the best feel. If you need iOS as well on a startup budget, a cross-platform build is usually the right trade. We will recommend one after the first call, with the reasons.",
      },
      {
        q: "Do you publish the app for us?",
        a: "Yes. We prepare the store listing, handle the release and set up the update pipeline. The developer account stays in your name.",
      },
    ],
  },
  {
    slug: "websites",
    number: "03",
    title: "Websites",
    seoTitle: "Website design and development",
    short: "Fast, accessible, search-ready websites that tell your story instead of filling a template.",
    intro:
      "A website is often the first product a customer touches. We design and build sites that are fast, accessible and maintainable rather than a template with a logo dropped in, with content structured so both search engines and AI assistants can read it.",
    screen: "site",
    device: "desktop",
    deliverables: [
      "Marketing sites and landing pages",
      "Story-led design with motion that serves the message",
      "Technical SEO, structured data and AI-readable content",
      "Performance budgets and accessibility (WCAG AA)",
      "Content editing your team can manage",
    ],
    goodFor: [
      "Startups that need to look as serious as they are",
      "Businesses whose current site no longer represents them",
      "Product launches that need a page people remember",
    ],
    examples: ["This website: designed and built by us"],
    relatedWork: [],
    faq: [
      {
        q: "Can we edit the content ourselves?",
        a: "Yes. We set up content editing to match how often you publish, from simple files to a headless CMS.",
      },
    ],
  },
  {
    slug: "custom-web-apps",
    number: "04",
    title: "Custom web apps",
    seoTitle: "Custom web app development: EMS, CRM, ERP and portals",
    short: "Employee management systems, CRMs, portals and internal tools shaped around how you actually work.",
    intro:
      "For businesses that have outgrown spreadsheets. We build the system your process needs (an employee management system, a CRM, a booking portal, an inventory tool), not a generic admin panel you have to bend your day around.",
    screen: "libify",
    device: "desktop",
    deliverables: [
      "EMS, HRMS and attendance systems",
      "CRMs, sales pipelines and client portals",
      "Inventory, booking and operations tools",
      "Role-based access, audit trails and exports",
      "Integrations with the tools you already use",
    ],
    goodFor: [
      "Small and medium businesses running on spreadsheets",
      "Startups whose operations need internal tooling",
      "Institutions such as libraries, schools and clinics",
    ],
    examples: ["Libify: library management", "Smart Attendance: attendance without roll call"],
    relatedWork: ["libify", "smart-attendance"],
    faq: [
      {
        q: "Why custom instead of off-the-shelf software?",
        a: "Off-the-shelf works when your process is standard. When it is not, you pay every month in workarounds. A custom app costs once and fits. We will tell you honestly which one you need.",
      },
    ],
  },
  {
    slug: "dashboards-data",
    number: "05",
    title: "Dashboards & data",
    seoTitle: "Dashboard development and data analysis",
    short: "Live dashboards and analysis that turn scattered numbers into decisions.",
    intro:
      "We connect the data you already have, clean it, and put the numbers that matter on one screen. Then we make sure someone can act on them: alerts, reports and analysis that answer a real question.",
    screen: "dashboard",
    device: "desktop",
    deliverables: [
      "Live business dashboards",
      "Data pipelines and cleaning",
      "Analysis and reporting",
      "KPI definitions that the whole team agrees on",
      "Automated reports and alerts",
    ],
    goodFor: [
      "Founders who want one source of truth",
      "Operations teams reconciling several spreadsheets",
      "Businesses preparing for investors or audits",
    ],
    examples: ["Libify: circulation, stock and members on one screen"],
    relatedWork: ["libify"],
    faq: [
      {
        q: "Which tools do you build dashboards in?",
        a: "Whatever suits your team: a custom web dashboard when it needs to be part of your product, or an established BI tool when your analysts already live there.",
      },
    ],
  },
  {
    slug: "datasets-model-engineering",
    number: "06",
    title: "Datasets & model engineering",
    seoTitle: "LLM datasets, RLHF/SFT data and model engineering",
    short: "RLHF and SFT data, evaluation and contract engineering for teams that train models.",
    intro:
      "For 1.5 years and counting we have worked across 4 frontier model programmes: task authoring, review, evaluation, agentic coding and tool use. We also prepare high-quality datasets, delivered ready to train on.",
    screen: "contract",
    device: "desktop",
    deliverables: [
      "RLHF and SFT training data bundles",
      "Task authoring, review and evaluation",
      "Agentic coding and tool-use tasks",
      "Audio datasets (ATC and VAD) labelled to 1 ms accuracy",
      "Object localisation and action-segmented video",
    ],
    goodFor: ["Model teams and AI labs", "Data vendors who need engineering depth", "Companies fine-tuning their own models"],
    examples: ["4 model programmes", "1.5 years+ of continuous engagement"],
    relatedWork: ["contract-engineering"],
    faq: [
      {
        q: "How does an engagement start?",
        a: "With a trial slice: a small piece of work delivered first, so both sides see the standard before committing. No lock-in either way.",
      },
    ],
  },
  {
    slug: "applied-research",
    number: "07",
    title: "Applied R&D",
    seoTitle: "Applied AI research and development",
    short: "Research that ends in something that runs, from published papers to production prototypes.",
    intro:
      "We publish. Our work on categorising speech stutters with bidirectional LSTMs and attention is peer-reviewed on IEEE Xplore. We bring the same rigour to client problems that need investigation before engineering.",
    screen: "research",
    device: "desktop",
    deliverables: [
      "Feasibility studies and technical spikes",
      "Model prototyping and benchmarking",
      "Research write-ups and papers",
      "Moving prototypes from notebooks to production",
    ],
    goodFor: [
      "Startups with a technically uncertain core idea",
      "Companies exploring AI before committing a budget",
      "Academic and industry collaborations",
    ],
    examples: ["IEEE Xplore: speech stutter categorisation"],
    relatedWork: ["docusense"],
    faq: [
      {
        q: "What if the research says the idea will not work?",
        a: "Then you find out in weeks instead of after a full build, which is the cheapest good news a startup can get.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
