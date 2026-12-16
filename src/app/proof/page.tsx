import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/sections/PageHero";
import { NightAI } from "@/components/sections/NightAI";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { ChapterLabel } from "@/components/ui/Chapter";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Arrow } from "@/components/ui/Arrow";
import { clients } from "@/content/studio";
import { links } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Proof: clients, research and shipped products",
  description:
    "500+ Play Store installs, a peer-reviewed IEEE paper, 1.5 years+ across 4 frontier model programmes and 6 clients including Turing, Outlier and Handshake AI.",
  path: "/proof",
});

const ledger = [
  { what: "BrieflyTube crosses 500+ installs", where: "Google Play", kind: "Product", href: links.playStore },
  { what: "Peer-reviewed paper on speech stutter categorisation", where: "IEEE Xplore", kind: "Research", href: links.ieee },
  { what: "1.5 years+ across 4 frontier model programmes", where: "Fabel5 · Mythos · Gemini · OpenAI", kind: "Contract", href: "/work/contract-engineering" },
  { what: "DocuSense: grounded, cited semantic search", where: "Live", kind: "Product", href: links.docusense },
  { what: "WayFinder: from a reel to a walkable route", where: "Live", kind: "Product", href: links.wayfinder },
  { what: "Libify: library management dashboard", where: "Nearing completion", kind: "Product", href: "/work/libify" },
];

export default function ProofPage() {
  return (
    <PageTransition>
      <PageHero
        label="Proof"
        title={
          <>
            Shipped, published, <span className="em">paid for.</span>
          </>
        }
        lede={<p>Every claim on this site links to something you can check: a store listing, a paper, a live product or a client.</p>}
      />

      <section className="pb-24" aria-labelledby="ledger-title">
        <div className="wrap">
          <ChapterLabel n="01">
            <span id="ledger-title">The ledger</span>
          </ChapterLabel>
          <Reveal as="ol" className="mt-8 border-t border-line" stagger={0.06}>
            {ledger.map((l, i) => {
              const ext = l.href.startsWith("http");
              return (
                <li key={l.what} data-reveal>
                  <a
                    href={l.href}
                    {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-line py-6 md:grid-cols-[3rem_1.4fr_1fr_8rem_auto]"
                  >
                    <span className="mono text-sanguine">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[clamp(1.15rem,2vw,1.6rem)] font-semibold tracking-[-0.025em] transition-transform duration-500 group-hover:translate-x-2">
                      {l.what}
                    </span>
                    <span className="hidden text-ink-soft md:block">{l.where}</span>
                    <span className="mono hidden text-ink-soft md:block">{l.kind}</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors group-hover:bg-ink group-hover:text-paper">
                      <Arrow dir={ext ? "up-right" : "right"} />
                      {ext && <span className="sr-only">(opens in a new tab)</span>}
                    </span>
                  </a>
                </li>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section className="chapter paper-deep" aria-labelledby="clients-title">
        <div className="wrap">
          <div className="mb-14 grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <ChapterLabel n="02">Who we work with</ChapterLabel>
              <SplitReveal id="clients-title" className="display h-lg mt-6 max-w-[12ch]">
                A short list, on <span className="em">purpose.</span>
              </SplitReveal>
            </div>
            <p className="lede md:justify-self-end">We take on what we can do properly. There is room for one more.</p>
          </div>
          <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {clients.map((c) => (
              <article key={c.name} data-reveal className="flex flex-col gap-8 rounded-[var(--radius)] bg-ivory p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-lg font-bold tracking-[-0.04em] text-paper" aria-hidden="true">
                    {c.mono}
                  </span>
                  <span className="mono text-sanguine">{c.tag}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em]">{c.name}</h3>
                  <p className="mt-2 text-ink-soft">{c.body}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <NightAI n="03" />
      <ClosingCTA />
    </PageTransition>
  );
}
