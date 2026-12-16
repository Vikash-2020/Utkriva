import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageTransition } from "@/components/layout/PageTransition";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { DetailSkeleton } from "@/components/sections/DetailSkeleton";
import { formatDate, getPost, posts } from "@/content/insights";
import { JsonLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.description, path: `/insights/${p.slug}` });
}

/* The page never reads the URL, so every article shares one instant shell;
   the slug-specific content reads params inside Suspense. */
export default function Post({ params }: Props) {
  return (
    <PageTransition>
      <Suspense fallback={<DetailSkeleton back={{ href: "/insights", label: "← All insights" }} />}>
        <PostContent params={params} />
      </Suspense>
      <ClosingCTA />
    </PageTransition>
  );
}

async function PostContent({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const { default: Body } = await import(`@/content/insights/${slug}.mdx`);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/logo.svg` } },
          mainEntityOfPage: `${site.url}/insights/${p.slug}`,
        }}
      />
      <article>
        <header className="pb-14 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
          <div className="wrap max-w-[1100px]">
            <Link href="/insights" className="mono link-draw text-sanguine">
              ← All insights
            </Link>
            <SplitReveal as="h1" trigger="none" delay={0.1} className="display h-lg mt-8">
              {p.title}
            </SplitReveal>
            <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-ink-soft">
              <span className="mono text-sanguine">{p.tag}</span>
              <time dateTime={p.date}>{formatDate(p.date)}</time>
              <span>{p.readingTime} read</span>
            </p>
          </div>
        </header>
        <div className="wrap max-w-[1100px] border-t border-line pb-24 pt-14">
          <div className="prose-utk mx-auto">
            <Body />
          </div>
        </div>
      </article>
    </>
  );
}
