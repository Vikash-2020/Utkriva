import Link from "next/link";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { Arrow } from "@/components/ui/Arrow";
import { formatDate, posts } from "@/content/insights";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Insights: notes on building products, apps and AI",
  description: "Practical notes from the Utkriva team on MVPs, mobile apps, AI features and shipping software that lasts.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <PageTransition>
      <PageHero
        label="Insights"
        title={
          <>
            Notes from the <span className="em">workbench.</span>
          </>
        }
        lede={<p>What we have learned building apps, websites and AI products, written for founders and the teams who build with them.</p>}
      />
      <section className="pb-28" aria-label="Articles">
        <div className="wrap">
          <Reveal as="ul" className="border-t border-line">
            {posts.map((p) => (
              <li key={p.slug} data-reveal>
                <Link
                  href={`/insights/${p.slug}`}
                  prefetch={true}
                  className="group grid gap-4 border-b border-line py-10 md:grid-cols-[10rem_1fr_auto] md:items-center md:gap-10"
                  data-cursor="Read"
                >
                  <span className="mono text-sanguine">
                    {p.tag} · {p.readingTime}
                  </span>
                  <span>
                    <span className="block text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.04em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2">
                      {p.title}
                    </span>
                    <span className="mt-3 block max-w-[60ch] text-ink-soft">{p.description}</span>
                  </span>
                  <span className="flex items-center gap-4">
                    <time dateTime={p.date} className="text-sm text-ink-soft">
                      {formatDate(p.date)}
                    </time>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors group-hover:bg-ink group-hover:text-paper">
                      <Arrow />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
