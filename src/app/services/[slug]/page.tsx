import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/sections/PageHero";
import { SketchToUI } from "@/components/mock/SketchToUI";
import { Reveal } from "@/components/motion/Reveal";
import { ChapterLabel } from "@/components/ui/Chapter";
import { Button } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { Faq, faqLd } from "@/components/sections/Faq";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { DetailSkeleton } from "@/components/sections/DetailSkeleton";
import { getService, services } from "@/content/services";
import { getWork } from "@/content/work";
import { JsonLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle, description: `${s.short} ${s.intro.split(". ")[0]}.`, path: `/services/${s.slug}` });
}

/* The page never reads the URL, so every service shares one instant shell;
   the slug-specific content reads params inside Suspense. */
export default function ServicePage({ params }: Props) {
  return (
    <PageTransition>
      <Suspense fallback={<DetailSkeleton />}>
        <ServiceContent params={params} />
      </Suspense>
      <ClosingCTA />
    </PageTransition>
  );
}

async function ServiceContent({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = s.relatedWork.map(getWork).filter((w) => !!w);
  const words = s.title.split(" ");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          serviceType: s.seoTitle,
          description: s.intro,
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed: "Worldwide",
        }}
      />
      {s.faq.length > 0 && <JsonLd data={faqLd(s.faq)} />}

      <PageHero
        label={`Service ${s.number} / 07`}
        title={
          <>
            {words.slice(0, -1).join(" ")} <span className="em">{words.at(-1)}</span>
          </>
        }
        lede={<p>{s.intro}</p>}
        aside={
          <Button href={`/contact?type=${s.slug}`} variant="ember">
            Get a quote
          </Button>
        }
      />

      <section className="paper-deep py-20 md:py-28" aria-label={`${s.title} example`}>
        <div className="wrap flex justify-center">
          <SketchToUI id={s.screen} device={s.device} className={s.device === "phone" ? "w-[min(70vw,320px)]" : "w-full max-w-[980px]"} />
        </div>
      </section>

      <section className="chapter">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          <div>
            <ChapterLabel n="01">What you get</ChapterLabel>
            <Reveal as="ul" className="mt-8 border-t border-line">
              {s.deliverables.map((d, i) => (
                <li key={d} data-reveal className="flex items-baseline gap-5 border-b border-line py-5 text-lg">
                  <span className="mono text-sanguine">{String(i + 1).padStart(2, "0")}</span>
                  {d}
                </li>
              ))}
            </Reveal>
          </div>
          <div>
            <ChapterLabel n="02">A good fit for</ChapterLabel>
            <Reveal as="ul" className="mt-8 space-y-4">
              {s.goodFor.map((g) => (
                <li key={g} data-reveal className="rounded-[var(--radius)] bg-ivory p-6 text-lg font-semibold tracking-[-0.01em]">
                  {g}
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pb-24" aria-labelledby="related-title">
          <div className="wrap">
            <ChapterLabel n="03">
              <span id="related-title">Proof, not promises</span>
            </ChapterLabel>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {related.map((w) => (
                <li key={w.slug}>
                  <Link href={`/work/${w.slug}`} prefetch={true} className="group flex h-full flex-col justify-between gap-10 rounded-[var(--radius)] border border-line p-7 transition-colors duration-300 hover:bg-ink hover:text-paper" data-cursor="View">
                    <span className="mono text-sanguine group-hover:text-ember">{w.kind}</span>
                    <span>
                      <span className="block text-3xl font-semibold tracking-[-0.04em]">{w.name}</span>
                      <span className="mt-2 flex items-center justify-between gap-4 opacity-70">
                        {w.oneLiner} <Arrow />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {s.faq.length > 0 && (
        <section className="pb-24" aria-labelledby="faq-title">
          <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <ChapterLabel n="04">Questions</ChapterLabel>
              <h2 id="faq-title" className="display h-md mt-5">
                Asked <span className="em">often.</span>
              </h2>
            </div>
            <Faq items={s.faq} />
          </div>
        </section>
      )}

      <nav aria-label="Other services" className="border-t border-line">
        <div className="wrap flex flex-wrap gap-x-8 gap-y-3 py-10">
          <span className="mono text-sanguine">Other services</span>
          {services
            .filter((x) => x.slug !== s.slug)
            .map((x) => (
              <Link key={x.slug} href={`/services/${x.slug}`} prefetch={true} className="link-draw">
                {x.title}
              </Link>
            ))}
        </div>
      </nav>
    </>
  );
}
