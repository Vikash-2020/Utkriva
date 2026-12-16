import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { work } from "@/content/work";
import { services } from "@/content/services";
import { posts } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/services", "/startups", "/proof", "/about", "/insights", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...work.map((w) => ({ url: `${site.url}/work/${w.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${site.url}/insights/${p.slug}`, lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
