import { links } from "@/lib/site";
import type { ScreenId } from "@/components/mock/screens";

export type WorkStatus = "live" | "ongoing" | "nearing" | "building";

export type Work = {
  slug: string;
  name: string;
  kind: string;
  status: WorkStatus;
  statusLabel: string;
  oneLiner: string;
  summary: string;
  screen: ScreenId;
  device: "phone" | "desktop";
  link?: { label: string; href: string };
  facts: { label: string; value: string }[];
  problem: string;
  approach: string[];
  outcome: string;
  /** TODO(client): fill per project. The section is hidden while empty. */
  stack: string[];
  services: string[];
};

export const work: Work[] = [
  {
    slug: "brieflytube",
    name: "BrieflyTube",
    kind: "Android app · AI summarisation",
    status: "live",
    statusLabel: "Live · 500+ installs",
    oneLiner: "Long videos, read in seconds.",
    summary:
      "Listed on Google Play as Online Video Summarizer. It turns a long video into a clean, readable summary in seconds, and explains its own value the moment you open it.",
    screen: "briefly",
    device: "phone",
    link: { label: "Get it on Google Play", href: links.playStore },
    facts: [
      { label: "Platform", value: "Android" },
      { label: "Installs", value: "500+" },
      { label: "Status", value: "Live on Google Play" },
    ],
    problem:
      "Most of what people want from a long video sits in a few minutes of it. Scrubbing through an hour of footage to find those minutes is slow, and the time is rarely there to spare.",
    approach: [
      "We built it as a product first: one job, done well. Paste a video, get a summary you can actually read.",
      "The first screen explains its own value, so a new user understands the app without an onboarding tour.",
      "We shipped it to the Play Store and kept iterating against real reviews rather than our own assumptions.",
    ],
    outcome:
      "More than 500 installs on Google Play, with real user reviews. It is the clearest proof of how we work: an idea taken all the way to a product people choose to install.",
    stack: [],
    services: ["android-apps", "ai-apps-agents"],
  },
  {
    slug: "wayfinder",
    name: "WayFinder",
    kind: "Travel · Reels to routes",
    status: "live",
    statusLabel: "Live",
    oneLiner: "From a reel to a route you can walk.",
    summary:
      "A reel makes you want to go somewhere. WayFinder names the place, works out how to reach it, and hands back an itinerary you can walk.",
    screen: "wayfinder",
    device: "phone",
    link: { label: "Open WayFinder", href: links.wayfinder },
    facts: [
      { label: "Domain", value: "Travel" },
      { label: "Type", value: "AI web application" },
      { label: "Status", value: "Live" },
    ],
    problem:
      "Travel inspiration now arrives as short video. The reel shows a beautiful place, but rarely says where it is or how to get there.",
    approach: [
      "WayFinder identifies the place from the reel, so the user does not have to play detective in the comments.",
      "It then works out the route and turns it into an itinerary a person can actually follow.",
      "The interface keeps the AI out of sight: you bring a reel, you leave with a plan.",
    ],
    outcome:
      "A working, live application that turns passive scrolling into a trip. It shows how AI can sit quietly inside a consumer product instead of being the headline.",
    stack: [],
    services: ["ai-apps-agents", "custom-web-apps"],
  },
  {
    slug: "docusense",
    name: "DocuSense",
    kind: "Semantic search · RAG",
    status: "live",
    statusLabel: "Live",
    oneLiner: "Ask a corpus a real question.",
    summary:
      "Deep semantic comprehension across specialised knowledge bases. Ask a corpus a real question and get a grounded, cited answer.",
    screen: "docusense",
    device: "desktop",
    link: { label: "Open DocuSense", href: links.docusense },
    facts: [
      { label: "Type", value: "Retrieval and semantic search" },
      { label: "Answers", value: "Grounded and cited" },
      { label: "Status", value: "Live" },
    ],
    problem:
      "Specialised knowledge bases are large, dense and full of their own vocabulary. Keyword search misses the point and generic chatbots invent answers.",
    approach: [
      "Retrieval over the whole corpus, so answers come from the documents rather than from a model's memory.",
      "Every answer is grounded and cited, so a reader can check the source in one click.",
      "Built to be evaluated: we measure whether an answer is actually better, not whether it sounds confident.",
    ],
    outcome:
      "A live semantic search tool for specialised corpora. The same pattern powers internal knowledge assistants for teams that live in documents.",
    stack: [],
    services: ["ai-apps-agents", "applied-research"],
  },
  {
    slug: "libify",
    name: "Libify",
    kind: "Library management dashboard",
    status: "nearing",
    statusLabel: "Nearing completion",
    oneLiner: "One screen for a whole library.",
    summary:
      "A dashboard that gives a library one screen for circulation, stock and members. Built around a real library workflow rather than a generic admin panel.",
    screen: "libify",
    device: "desktop",
    facts: [
      { label: "Type", value: "Custom web app" },
      { label: "Covers", value: "Circulation, stock, members" },
      { label: "Status", value: "Nearing completion" },
    ],
    problem:
      "Small libraries run on spreadsheets and paper registers. Knowing what is out, what is overdue and who has it means opening three files and asking a colleague.",
    approach: [
      "We started from the librarian's day, not from a database schema.",
      "Circulation, stock and members live on one screen, so the common questions are answered at a glance.",
      "It is built as a custom web app, so it fits the library's process instead of forcing a new one.",
    ],
    outcome:
      "Nearing completion. Libify is the template for the custom web apps we build for small organisations that have outgrown spreadsheets.",
    stack: [],
    services: ["custom-web-apps", "dashboards-data"],
  },
  {
    slug: "smart-attendance",
    name: "Smart Attendance",
    kind: "Attendance system",
    status: "building",
    statusLabel: "In build",
    oneLiner: "Attendance that takes itself.",
    summary:
      "Attendance that takes itself: no roll call, no paperwork, no proxies. Designed for classrooms and small teams alike.",
    screen: "attendance",
    device: "phone",
    facts: [
      { label: "For", value: "Classrooms and small teams" },
      { label: "Removes", value: "Roll call, paperwork, proxies" },
      { label: "Status", value: "In build" },
    ],
    problem:
      "Roll call wastes the first minutes of every class, paper registers get lost, and proxy attendance is easy to fake.",
    approach: [
      "Attendance is captured automatically, so nobody has to call names or sign sheets.",
      "Records are kept digitally and are ready for reports the moment a session ends.",
      "Designed to work for a classroom of students or a small team at work.",
    ],
    outcome:
      "Currently in build. It joins Libify as a focused tool for education and small organisations.",
    stack: [],
    services: ["android-apps", "ai-apps-agents"],
  },
  {
    slug: "contract-engineering",
    name: "Contract engineering",
    kind: "Frontier model programmes",
    status: "ongoing",
    statusLabel: "Ongoing · 1.5 years+",
    oneLiner: "Engineering judgement for model teams.",
    summary:
      "Contractual engineering for model teams. Over 1.5 years and counting we have worked on the Fabel5, Mythos, Gemini and OpenAI programmes.",
    screen: "contract",
    device: "desktop",
    link: { label: "Discuss a contract", href: "/contact?type=contract" },
    facts: [
      { label: "Programmes", value: "4" },
      { label: "Engagement", value: "1.5 years+, continuous" },
      { label: "Languages", value: "Python, TypeScript, JavaScript" },
    ],
    problem:
      "Model teams need tasks that require a working engineer's judgement rather than a checklist, and evaluation work that shows whether an output is actually better.",
    approach: [
      "Scope: you describe the work, and we say plainly what we can take on and what we cannot.",
      "Trial slice: a small piece is delivered first, so both sides see the standard before committing.",
      "Deliver: continuous contribution at an agreed rate, reviewed against your own quality bar.",
      "Scale: widen the engagement or wind it down. No lock-in either way.",
    ],
    outcome:
      "1.5 years+ of continuous work across 4 model programmes, covering task authoring, review, evaluation, agentic coding and tool use, plus dataset preparation (ATC and VAD audio labelled to 1 ms accuracy, object localisation and action-segmented video).",
    stack: ["Python", "TypeScript", "JavaScript", "Cline", "OpenClaw"],
    services: ["datasets-model-engineering", "applied-research"],
  },
];

export const getWork = (slug: string) => work.find((w) => w.slug === slug);
