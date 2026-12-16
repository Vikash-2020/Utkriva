/* Studio-wide content: manifesto, method, team, clients, proof and startup offer.
   Anything marked TODO(client) needs confirmation before launch. */

export const stats = [
  { value: 500, suffix: "+", label: "Play Store installs" },
  { value: 4, suffix: "", label: "Model programmes" },
  { value: 6, suffix: "", label: "Clients served" },
  { value: 4, suffix: "", label: "Products delivered" },
  { value: 1, suffix: "", label: "IEEE paper" },
] as const;

export const manifesto = [
  {
    numeral: "I",
    line: "Problem before stack.",
    body: "We start from what has to change for the user, then pick the tools. Never the other way round.",
  },
  {
    numeral: "II",
    line: "Built to run, not to demo.",
    body: "Nothing goes out that we would not run ourselves. Demos impress for a day; working systems pay for years.",
  },
  {
    numeral: "III",
    line: "AI where it earns its place.",
    body: "We have helped train frontier models, so we know where AI helps and where it is just a sticker on the box.",
  },
  {
    numeral: "IV",
    line: "Fair price, full ownership.",
    body: "Senior engineering at a price a startup can say yes to. The code, the data and the IP are yours.",
  },
] as const;

export const method = [
  {
    n: "01",
    title: "Listen",
    body: "A short call about the problem, the users and the budget. If we are not the right team, we say so and point you somewhere better.",
  },
  {
    n: "02",
    title: "Blueprint",
    body: "We sketch the product: screens, data, the smallest version worth building, and a fixed quote with a timeline.",
  },
  {
    n: "03",
    title: "Build",
    body: "Weekly working slices you can click, not status reports. You see the product grow and steer it while it is cheap to change.",
  },
  {
    n: "04",
    title: "Ship",
    body: "Launch to the Play Store, the web or your servers, with monitoring in place and the keys handed to you.",
  },
  {
    n: "05",
    title: "Grow",
    body: "Fixes, features and AI upgrades as your users teach you what matters. Stay with us or take it in-house. No lock-in.",
  },
] as const;

export const team = [
  { name: "Vineet Sharma", role: "AI-ML Engineer", initials: "VS" },
  { name: "Vikash Sahni", role: "Data Analyst & Android Developer", initials: "VS" },
  { name: "Sarthak Gupta", role: "Full Stack Developer", initials: "SG" },
] as const;

export const clients = [
  {
    name: "AyantrAI",
    mono: "Ay",
    tag: "Products & AI-ML services",
    body: "Products built end to end alongside machine learning work.",
  },
  { name: "Alignerr", mono: "Al", tag: "Applied AI", body: "Applied AI work delivered under contract." },
  {
    name: "Turing",
    mono: "Tu",
    tag: "Model training",
    body: "Engineering and evaluation work for frontier model programmes.",
  },
  { name: "Handshake AI", mono: "Ha", tag: "Applied AI", body: "Expert task authoring and review." },
  {
    name: "Outlier",
    mono: "Ou",
    tag: "Datasets & annotation",
    body: "Annotation and dataset work across audio, image and video.",
  },
  {
    name: "Bandhan",
    mono: "Ba",
    tag: "Product & dashboards",
    body: "Product and dashboard work, built around how the business actually runs.",
  },
] as const;

/* TODO(client): confirm that naming these programmes publicly is allowed under each NDA. */
export const models = [
  { name: "Fabel5", body: "Task authoring and evaluation against a working engineer's judgement rather than a checklist." },
  { name: "Mythos", body: "Engineering work delivered to spec, reviewed and iterated against real model behaviour." },
  { name: "Gemini", body: "Continuous contribution across the programme, scaled up and down as the work required." },
  { name: "OpenAI", body: "Agentic coding and tool-use work, authored and reviewed against the programme's own bar." },
] as const;

export const research = {
  title:
    "An Integrated Usage of Bidirectional LSTM and Computer-based Cognitive Attention to Categorize Speech Stutters",
  venue: "IEEE Xplore",
  note: "Peer-reviewed. A second paper is being written.",
} as const;

/* ------------------------------------------------------------------ startups */

export type Package = {
  id: string;
  name: string;
  forWho: string;
  /** TODO(client): set a "from" price, e.g. "from ₹X". While null the card shows the quote promise. */
  price: string | null;
  /** TODO(client): confirm typical timelines. */
  timeline: string;
  includes: string[];
  featured?: boolean;
};

export const packages: Package[] = [
  {
    id: "mvp",
    name: "MVP Sprint",
    forWho: "From idea to a launched first version.",
    price: null,
    timeline: "6–8 weeks",
    includes: [
      "Scoping workshop and product blueprint",
      "Clickable prototype before code",
      "Android app or web app, plus admin panel",
      "Launch to the Play Store or the web",
      "30 days of post-launch fixes",
    ],
    featured: true,
  },
  {
    id: "ai",
    name: "AI Feature Add-on",
    forWho: "Put AI into a product you already have.",
    price: null,
    timeline: "2–4 weeks",
    includes: [
      "Assistant or search over your own data",
      "Summarisation, extraction or classification",
      "Evaluation set built from real questions",
      "Cost and safety guardrails",
    ],
  },
  {
    id: "partner",
    name: "Product Partner",
    forWho: "A senior team on call, month by month.",
    price: null,
    timeline: "Monthly, no lock-in",
    includes: [
      "Roadmap and release planning",
      "Features, fixes and performance work",
      "Web, mobile, data and AI in one team",
      "Wind down any month",
    ],
  },
];

export const startupReasons = [
  {
    title: "Senior team, startup pricing",
    body: "A small, highly skilled team based in India. You pay for engineers who have shipped, not for layers of account management.",
  },
  {
    title: "A working slice in weeks",
    body: "You click a real version of your product early, then we iterate against real use rather than a spec.",
  },
  {
    title: "AI from people who help train it",
    body: "We have worked on frontier model programmes, so the AI in your product is chosen with judgement, not hype.",
  },
  {
    title: "You own everything",
    body: "Code, designs, data, store accounts and IP stay in your name from day one.",
  },
  {
    title: "Honest scoping",
    body: "If we are not the right team for it, we will say so and point you somewhere better.",
  },
] as const;

/* TODO(client): review every answer before launch. */
export const startupFaq = [
  {
    q: "How much does an MVP cost?",
    a: "It depends on the screens, the integrations and whether AI is involved. After one call we send a fixed quote with a timeline, so you know the number before any work starts.",
  },
  {
    q: "Who owns the code and the IP?",
    a: "You do. The repository, designs, data and any store or cloud accounts are set up in your name.",
  },
  {
    q: "Can you work with our existing team or codebase?",
    a: "Yes. We can extend what you have, add an AI feature to it, or take over a product that needs a steady hand.",
  },
  {
    q: "What happens after launch?",
    a: "Every build includes a period of post-launch fixes. After that you can keep us as a product partner month by month, or take it in-house with full documentation.",
  },
  {
    q: "Will you sign an NDA?",
    a: "Yes, before you share anything sensitive.",
  },
  {
    q: "Do you only work with startups?",
    a: "No. Startups are a large part of our work, but we also build for small businesses, institutions and AI model teams.",
  },
] as const;

export const projectTypes = [
  "Android / mobile app",
  "Website",
  "Custom web app (EMS, CRM…)",
  "AI feature or agent",
  "Dashboard & data",
  "Datasets / model work",
  "Not sure yet",
] as const;

export const stages = ["Just an idea", "Have designs", "Have an MVP", "Scaling"] as const;

/* TODO(client): adjust budget bands to match real pricing. */
export const budgets = ["Under ₹2L", "₹2L – ₹5L", "₹5L – ₹15L", "₹15L+", "Not sure"] as const;
