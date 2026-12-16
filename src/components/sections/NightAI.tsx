import { models, research } from "@/content/studio";
import { links } from "@/lib/site";
import { NightEmbers } from "@/components/three/Lazy3D";
import { NightLabel } from "@/components/ui/Chapter";
import { Button } from "@/components/ui/Button";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Arrow } from "@/components/ui/Arrow";

/** The night chapter: AI, frontier model work and research. */
export function NightAI({ n = "05" }: { n?: string }) {
  return (
    <section className="night relative overflow-hidden" data-theme="night" aria-labelledby="night-title">
      <div className="pointer-events-none absolute inset-0 opacity-90" aria-hidden="true">
        <NightEmbers />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night to-transparent"
        aria-hidden="true"
      />
      <div className="wrap chapter relative">
        <NightLabel n={n}>Night falls</NightLabel>
        <SplitReveal id="night-title" className="display h-lg mt-6 max-w-[13ch]">
          Systems that run <span className="em">while you sleep.</span>
        </SplitReveal>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <p className="lede">
            Agents that act, search that cites its sources, summaries that save hours. We build AI into products the way we learned on frontier model programmes: measured, grounded and boring in all the right places.
          </p>
          <div className="flex flex-wrap items-start gap-3 md:justify-end">
            <Button href="/services/ai-apps-agents" variant="ember" prefetch>
              AI apps &amp; agents
            </Button>
            <Button href="/work/contract-engineering" variant="light" prefetch>
              Model team work
            </Button>
          </div>
        </div>

        <div className="mt-24 flex items-end justify-between gap-6 border-b border-line pb-6">
          <p className="mono text-ember">Models we have helped train</p>
          <p className="mono text-paper/60">4 programmes · 1.5 years+</p>
        </div>
        <Reveal className="grid sm:grid-cols-2 lg:grid-cols-4">
          {models.map((m, i) => (
            <div
              key={m.name}
              data-reveal
              className="group relative border-b border-line py-10 sm:pr-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0"
            >
              <span className="mono text-paper/40">0{i + 1}</span>
              <p className="mt-6 text-[clamp(2rem,3vw,2.8rem)] font-semibold tracking-[-0.04em] transition-colors duration-500 group-hover:text-ember">
                {m.name}
              </p>
              <p className="mt-3 text-paper/65">{m.body}</p>
            </div>
          ))}
        </Reveal>

        <a
          href={links.ieee}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Read"
          className="group mt-20 grid items-center gap-8 rounded-[var(--radius)] border border-line bg-night-soft/80 p-8 backdrop-blur md:grid-cols-[auto_1fr_auto] md:p-10"
        >
          <span className="mono rounded-full border border-ember/40 px-3 py-1.5 text-ember">Research · {research.venue}</span>
          <span className="font-serif text-[clamp(1.4rem,2.2vw,2rem)] italic leading-snug">{research.title}</span>
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ember text-ink transition-transform duration-500 group-hover:rotate-[-45deg]">
            <Arrow />
            <span className="sr-only">Read the paper on IEEE Xplore (opens in a new tab)</span>
          </span>
        </a>
      </div>
    </section>
  );
}
