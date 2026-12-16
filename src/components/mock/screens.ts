/* One layout per screen. Each layout renders twice: as a hand-drawn sanguine
   sketch and as the finished interface. Phones use a 100 x 200 grid, desktops
   a 160 x 100 grid. */

export type Tone = "accent" | "ink" | "soft" | "ember" | "sage" | "ivory";

export type Block = {
  k:
    | "bar"
    | "title"
    | "text"
    | "img"
    | "pill"
    | "avatar"
    | "card"
    | "input"
    | "bars"
    | "line"
    | "donut"
    | "map"
    | "code";
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  tone?: Tone;
  lines?: number;
};

export type Note = { x: number; y: number; text: string; dir?: "left" | "right" };

export type Layout = { device: "phone" | "desktop"; blocks: Block[]; notes?: Note[] };

export type ScreenId =
  | "briefly"
  | "wayfinder"
  | "attendance"
  | "docusense"
  | "libify"
  | "dashboard"
  | "contract"
  | "site"
  | "research";

export const screens: Record<ScreenId, Layout> = {
  briefly: {
    device: "phone",
    blocks: [
      { k: "title", x: 8, y: 12, w: 58, h: 8, label: "BrieflyTube" },
      { k: "avatar", x: 80, y: 11, w: 12, h: 9, tone: "sage" },
      { k: "input", x: 8, y: 26, w: 84, h: 11, label: "Paste a video link…" },
      { k: "img", x: 8, y: 42, w: 84, h: 46, tone: "accent", label: "▶ 58:12" },
      { k: "pill", x: 8, y: 93, w: 42, h: 10, label: "Summarise", tone: "accent" },
      { k: "pill", x: 54, y: 93, w: 38, h: 10, label: "2 min read", tone: "soft" },
      { k: "title", x: 8, y: 112, w: 40, h: 6, label: "Summary" },
      { k: "text", x: 8, y: 122, w: 84, h: 32, lines: 5 },
      { k: "card", x: 8, y: 160, w: 84, h: 30, label: "Key moments", lines: 2 },
    ],
    notes: [{ x: 60, y: 30, text: "one job, done well", dir: "left" }],
  },
  wayfinder: {
    device: "phone",
    blocks: [
      { k: "title", x: 8, y: 12, w: 58, h: 8, label: "WayFinder" },
      { k: "img", x: 8, y: 26, w: 40, h: 62, tone: "ember", label: "reel" },
      { k: "card", x: 52, y: 26, w: 40, h: 28, label: "Spotted", lines: 2 },
      { k: "text", x: 52, y: 60, w: 40, h: 26, lines: 4 },
      { k: "title", x: 8, y: 96, w: 50, h: 6, label: "Your route" },
      { k: "map", x: 8, y: 106, w: 84, h: 46 },
      { k: "card", x: 8, y: 157, w: 84, h: 14, label: "Day 1 · Old city walk" },
      { k: "card", x: 8, y: 175, w: 84, h: 14, label: "Day 2 · Lake by boat" },
    ],
    notes: [{ x: 50, y: 96, text: "reel → route", dir: "right" }],
  },
  attendance: {
    device: "phone",
    blocks: [
      { k: "title", x: 8, y: 12, w: 64, h: 8, label: "Attendance" },
      { k: "pill", x: 8, y: 25, w: 52, h: 9, label: "Class 10-B · 09:00", tone: "soft" },
      { k: "donut", x: 22, y: 42, w: 56, h: 56, label: "38/40" },
      { k: "text", x: 26, y: 104, w: 48, h: 8, lines: 1 },
      { k: "card", x: 8, y: 118, w: 84, h: 14, label: "Present · 38", tone: "sage" },
      { k: "card", x: 8, y: 136, w: 84, h: 14, label: "Absent · 2" },
      { k: "card", x: 8, y: 154, w: 84, h: 14, label: "Proxies flagged · 0" },
      { k: "pill", x: 8, y: 176, w: 84, h: 12, label: "Export report", tone: "accent" },
    ],
    notes: [{ x: 70, y: 46, text: "no roll call", dir: "left" }],
  },
  docusense: {
    device: "desktop",
    blocks: [
      { k: "bar", x: 0, y: 0, w: 30, h: 100, tone: "soft" },
      { k: "title", x: 4, y: 6, w: 22, h: 5, label: "DocuSense" },
      { k: "text", x: 4, y: 18, w: 21, h: 34, lines: 6 },
      { k: "input", x: 36, y: 6, w: 118, h: 10, label: "What does the policy say about renewals?" },
      { k: "card", x: 36, y: 22, w: 76, h: 56, label: "Answer", lines: 6 },
      { k: "card", x: 116, y: 22, w: 38, h: 16, label: "[1] Policy.pdf · p.14", tone: "ivory" },
      { k: "card", x: 116, y: 42, w: 38, h: 16, label: "[2] Handbook · §3", tone: "ivory" },
      { k: "card", x: 116, y: 62, w: 38, h: 16, label: "[3] Notes.docx", tone: "ivory" },
      { k: "pill", x: 36, y: 84, w: 30, h: 9, label: "Ask follow-up", tone: "accent" },
    ],
    notes: [{ x: 118, y: 86, text: "every answer cited", dir: "left" }],
  },
  libify: {
    device: "desktop",
    blocks: [
      { k: "bar", x: 0, y: 0, w: 26, h: 100, tone: "ink" },
      { k: "title", x: 4, y: 6, w: 18, h: 5, label: "Libify", tone: "ivory" },
      { k: "text", x: 4, y: 18, w: 17, h: 30, lines: 5, tone: "ivory" },
      { k: "card", x: 31, y: 6, w: 39, h: 18, label: "Issued today · 128" },
      { k: "card", x: 74, y: 6, w: 39, h: 18, label: "Overdue · 9", tone: "accent" },
      { k: "card", x: 117, y: 6, w: 38, h: 18, label: "Members · 1,204" },
      { k: "bars", x: 31, y: 29, w: 78, h: 40 },
      { k: "card", x: 113, y: 29, w: 42, h: 40, label: "Due back", lines: 4 },
      { k: "text", x: 31, y: 74, w: 124, h: 20, lines: 3 },
    ],
    notes: [{ x: 60, y: 30, text: "one screen", dir: "right" }],
  },
  dashboard: {
    device: "desktop",
    blocks: [
      { k: "title", x: 6, y: 6, w: 40, h: 6, label: "Operations" },
      { k: "pill", x: 128, y: 5, w: 26, h: 8, label: "This week", tone: "soft" },
      { k: "card", x: 6, y: 18, w: 46, h: 18, label: "Revenue · ₹4.2L" },
      { k: "card", x: 57, y: 18, w: 46, h: 18, label: "Orders · 312" },
      { k: "card", x: 108, y: 18, w: 46, h: 18, label: "Churn · 1.8%", tone: "accent" },
      { k: "line", x: 6, y: 41, w: 98, h: 52 },
      { k: "donut", x: 112, y: 43, w: 40, h: 48, label: "72%" },
    ],
    notes: [{ x: 40, y: 44, text: "numbers → decisions", dir: "right" }],
  },
  contract: {
    device: "desktop",
    blocks: [
      { k: "bar", x: 0, y: 0, w: 160, h: 9, tone: "ink" },
      { k: "title", x: 4, y: 2, w: 40, h: 5, label: "task_0412.py", tone: "ivory" },
      { k: "code", x: 4, y: 14, w: 94, h: 80 },
      { k: "card", x: 104, y: 14, w: 52, h: 46, label: "Evaluation", lines: 4 },
      { k: "pill", x: 104, y: 65, w: 52, h: 9, label: "Correctness ✓", tone: "sage" },
      { k: "pill", x: 104, y: 78, w: 52, h: 9, label: "Tool use ✓", tone: "sage" },
    ],
    notes: [{ x: 60, y: 92, text: "judgement, not checklists", dir: "right" }],
  },
  site: {
    device: "desktop",
    blocks: [
      { k: "title", x: 6, y: 5, w: 22, h: 5, label: "Brand" },
      { k: "text", x: 92, y: 6, w: 44, h: 4, lines: 1 },
      { k: "pill", x: 138, y: 4, w: 18, h: 7, label: "Contact", tone: "accent" },
      { k: "title", x: 6, y: 22, w: 80, h: 14, label: "Your story, told." },
      { k: "text", x: 6, y: 42, w: 64, h: 12, lines: 2 },
      { k: "pill", x: 6, y: 60, w: 28, h: 9, label: "Get started", tone: "ink" },
      { k: "img", x: 92, y: 18, w: 62, h: 54, tone: "ember", label: "" },
      { k: "card", x: 6, y: 78, w: 46, h: 16, label: "Fast" },
      { k: "card", x: 57, y: 78, w: 46, h: 16, label: "Accessible" },
      { k: "card", x: 108, y: 78, w: 46, h: 16, label: "Search-ready" },
    ],
    notes: [{ x: 96, y: 76, text: "not a template", dir: "right" }],
  },
  research: {
    device: "desktop",
    blocks: [
      { k: "pill", x: 20, y: 6, w: 30, h: 7, label: "IEEE Xplore", tone: "soft" },
      { k: "title", x: 20, y: 17, w: 120, h: 9, label: "Categorising speech stutters" },
      { k: "text", x: 20, y: 30, w: 120, h: 6, lines: 1 },
      { k: "text", x: 20, y: 42, w: 56, h: 48, lines: 8 },
      { k: "line", x: 84, y: 42, w: 56, h: 30 },
      { k: "text", x: 84, y: 76, w: 56, h: 14, lines: 2 },
    ],
    notes: [{ x: 92, y: 40, text: "BiLSTM + attention", dir: "right" }],
  },
};

export const gridSize = (device: "phone" | "desktop") =>
  device === "phone" ? { W: 100, H: 200 } : { W: 160, H: 100 };
