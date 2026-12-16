import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageTransition } from "@/components/layout/PageTransition";
import { SketchToUI } from "@/components/mock/SketchToUI";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ChapterLabel } from "@/components/ui/Chapter";
import { Button } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { StatusPill } from "@/components/sections/WorkShelf";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { DetailSkeleton } from "@/components/sections/DetailSkeleton";
import { getWork, work } from "@/content/work";
import { getService } from "@/content/services";
import { JsonLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w) return {};
  return pageMeta({ title: `${w.name}: ${w.oneLiner}`, description: w.summary, path: `/work/${w.slug}` });
}

/* The page itself never reads the URL, so every case study shares one instant shell.
   The slug-specific content reads params inside Suspense (pre-built pages and
   prefetched links have it ready, so the placeholder rarely shows). */
export default function CaseStudy({ params }: Props) {
  return (
    <PageTransition>
      <Suspense fallback={<DetailSkeleton back={{ href: "/work", label: "← All work" }} />}>
        <CaseStudyContent params={params} />
      </Suspense>
      <ClosingCTA />
    </PageTransition>
  );
}

async function CaseStudyContent({ params }: Props) {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w) notFound();
  const idx = work.findIndex((x) => x.slug === w.slug);
  const next = work[(idx + 1) % work.length];
  const external = w.link && w.link.href.startsWith("http");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: w.name,
          description: w.summary,
          url: `${site.url}/work/${w.slug}`,
          creator: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <section className="pb-16 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
        <div className="wrap">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/work" className="mono link-draw text-sanguine">
              ← All work
            </Link>
            <StatusPill w={w} />
          </div>
          <p className="mono mt-10 text-ink-soft">{w.kind}</p>
          <SplitReveal as="h1" trigger="none" delay={0.1} className="display h-xl mt-4">
            {w.name}
          </SplitReveal>
          <div className="mt-10 grid gap-10 border-t border-line pt-10 md:grid-cols-[1.2fr_1fr]">
            <p className="lede !max-w-[44ch]">{w.summary}</p>
            <dl className="grid grid-cols-3 gap-6">
              {w.facts.map((f) => (
                <div key={f.label}>
                  <dt className="mono text-[0.65rem] text-ink-soft">{f.label}</dt>
                  <dd className="mt-2 font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {w.link && (
            <div className="mt-10">
              <Button href={w.link.href} external={external} variant="ember">
                {w.link.label}
              </Button>
            </div>
          )}
        </div>
      </section>

      <section className="paper-deep py-20 md:py-28" aria-label={`${w.name} interface`}>
        <div className="wrap flex justify-center">
          <SketchToUI id={w.screen} device={w.device} className={w.device === "phone" ? "w-[min(70vw,320px)]" : "w-full max-w-[1000px]"} start="top 80%" />
        </div>
      </section>

      <section className="chapter">
        <div className="wrap grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <ChapterLabel n="01">The problem</ChapterLabel>
          </div>
          <SplitReveal as="p" className="display h-sm !text-[clamp(1.5rem,2.6vw,2.4rem)] !leading-[1.2] !tracking-[-0.025em]">
            {w.problem}
          </SplitReveal>

          <div>
            <ChapterLabel n="02">The approach</ChapterLabel>
          </div>
          <Reveal as="ol" className="space-y-8">
            {w.approach.map((a, i) => (
              <li key={i} data-reveal className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line pt-6">
                <span className="mono pt-1 text-sanguine">0{i + 1}</span>
                <p className="text-lg text-ink-soft">{a}</p>
              </li>
            ))}
          </Reveal>

          <div>
            <ChapterLabel n="03">The outcome</ChapterLabel>
          </div>
          <div>
            <p className="font-serif text-[clamp(1.6rem,2.8vw,2.6rem)] italic leading-[1.25]">{w.outcome}</p>
          </div>

          {w.stack.length > 0 && (
            <>
              <div>
                <ChapterLabel n="04">Stack</ChapterLabel>
              </div>
              <ul className="flex flex-wrap gap-2">
                {w.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line px-4 py-2">
                    {s}
                  </li>
                ))}
              </ul>
            </>
          )}

          <div>
            <ChapterLabel n={w.stack.length ? "05" : "04"}>Services involved</ChapterLabel>
          </div>
          <ul className="flex flex-wrap gap-3">
            {w.services.map((s, i) => {
              const svc = getService(s);
              return svc ? (
                <li key={s}>
                  <Link href={`/services/${svc.slug}`} prefetch={true} className="link-draw text-lg font-semibold">
                    {svc.title}
                  </Link>
                  {i < w.services.length - 1 && (
                    <span className="ml-3 text-ink-soft" aria-hidden="true">
                      /
                    </span>
                  )}
                </li>
              ) : null;
            })}
          </ul>
        </div>
      </section>

      <Link href={`/work/${next.slug}`} prefetch={true} className="group block border-t border-line" data-cursor="Next">
        <div className="wrap flex items-end justify-between gap-6 py-16 md:py-24">
          <div>
            <p className="mono text-sanguine">Next project</p>
            <p className="display h-lg mt-4 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-4">
              {next.name}
            </p>
          </div>
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink text-2xl text-paper transition-colors duration-300 group-hover:bg-terracotta">
            <Arrow />
          </span>
        </div>
      </Link>
    </>
  );
}
