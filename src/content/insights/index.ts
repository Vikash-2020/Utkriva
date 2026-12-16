import { meta as mvp } from "./how-small-should-an-mvp-be.mdx";
import { meta as ai } from "./where-ai-earns-its-place.mdx";
import { meta as mobile } from "./native-or-cross-platform.mdx";

export type PostMeta = { title: string; description: string; date: string; readingTime: string; tag: string };

/* TODO(client): these articles are drafts written for launch; review before publishing. */
export const posts: (PostMeta & { slug: string })[] = [
  { slug: "native-or-cross-platform", ...mobile },
  { slug: "where-ai-earns-its-place", ...ai },
  { slug: "how-small-should-an-mvp-be", ...mvp },
].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
