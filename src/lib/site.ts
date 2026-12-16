export const site = {
  name: "Utkriva",
  url: "https://www.utkriva.com",
  tagline: "From sketch to system.",
  signoff: "Elevate what exists.",
  description:
    "Utkriva is an engineering studio from India building Android apps, websites, custom web software and AI that ship to production, at a price a startup can say yes to.",
  email: "connect@utkriva.com",
  phone: "+91 70232 37348",
  phoneHref: "tel:+917023237348",
  country: "India",
  // TODO(client): add real profile URLs. Empty entries are not rendered.
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "GitHub", href: "" },
    { label: "Instagram", href: "" },
  ],
} as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Startups", href: "/startups" },
  { label: "Proof", href: "/proof" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
] as const;

export const links = {
  playStore:
    "https://play.google.com/store/apps/details?id=com.yvs.video_transcription_summerizer",
  wayfinder: "https://wayfinder17.onrender.com/",
  docusense: "https://detailsextractor.onrender.com/",
  ieee: "https://ieeexplore.ieee.org/document/10073818/",
} as const;
