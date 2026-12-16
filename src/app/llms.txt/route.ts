import { site } from "@/lib/site";
import { services } from "@/content/services";
import { work } from "@/content/work";
import { posts } from "@/content/insights";

/* A plain-text summary of the site for AI assistants (llms.txt convention). */
export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Contact: ${site.email} · ${site.phone} · ${site.country}`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${site.url}/services/${s.slug}): ${s.short}`),
    "",
    "## Work",
    ...work.map((w) => `- [${w.name}](${site.url}/work/${w.slug}) (${w.statusLabel}): ${w.summary}`),
    "",
    "## For startups",
    `- [Packages and FAQ](${site.url}/startups): MVP Sprint, AI Feature Add-on, Product Partner.`,
    "",
    "## Insights",
    ...posts.map((p) => `- [${p.title}](${site.url}/insights/${p.slug}): ${p.description}`),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
