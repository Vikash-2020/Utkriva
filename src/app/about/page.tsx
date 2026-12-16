import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/sections/PageHero";
import { Manifesto } from "@/components/sections/home/Manifesto";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { ChapterLabel } from "@/components/ui/Chapter";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { team } from "@/content/studio";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About: a small engineering studio from India",
  description:
    "Utkriva is a small, highly skilled team that builds apps, websites, custom software and AI, does R&D and contract engineering for frontier model teams.",
  path: "/about",
});

const how = [
  {
    t: "Our approach",
    b: "We start from the problem, not the stack. A short scoping conversation, a working slice you can try within weeks, then iteration against real use rather than a spec. Nothing goes out that we would not run ourselves.",
  },
  {
    t: "What we specialise in",
    b: "Applied AI and R&D: retrieval over specialised corpora, models in production rather than notebooks, and the evaluation that tells you whether any of it is actually better. Alongside that, the apps, sites, dashboards and interfaces that make the output usable.",
  },
  {
    t: "Who we work with",
    b: "Startups that need a first version built properly, small businesses that have outgrown spreadsheets, and frontier model teams that need engineering judgement rather than a checklist. Different scales, same job: build the thing properly and hand it over working.",
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHero
        label="About us"
        title={
          <>
            A small team that ships <span className="em">real</span> things.
          </>
        }
        lede={
          <p>
            Utkriva is a small, highly skilled team. We build products for clients, ship products of our own, do R&amp;D and contract engineering for frontier model teams, and give local businesses a voice on a global level.
          </p>
        }
      />

      <section className="chapter pt-0" aria-labelledby="sign-title">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <ChapterLabel n="01">Our sign-off</ChapterLabel>
          <div>
            <SplitReveal id="sign-title" className="display h-lg">
              Elevate what <span className="em">exists.</span>
            </SplitReveal>
            <p className="lede mt-8 !max-w-[52ch]">
              Every idea already exists somewhere: in a notebook, a spreadsheet, a reel, a founder&apos;s head. Our job is to take what is there and lift it into something that runs, sells and lasts. That is why our work starts as a sketch.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="sr-only">
            How we work
          </h2>
          <Reveal className="grid gap-4 lg:grid-cols-3">
            {how.map((h, i) => (
              <article key={h.t} data-reveal className="rounded-[var(--radius)] border border-line bg-ivory p-8">
                <p className="mono text-sanguine">0{i + 1}</p>
                <h3 className="mt-8 text-2xl font-semibold tracking-[-0.03em]">{h.t}</h3>
                <p className="mt-4 text-ink-soft">{h.b}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <Manifesto n="02" />

      <section className="chapter" aria-labelledby="team-title">
        <div className="wrap">
          <ChapterLabel n="03">The team</ChapterLabel>
          <SplitReveal id="team-title" className="display h-lg mt-6 max-w-[12ch]">
            The people who <span className="em">answer</span> your email.
          </SplitReveal>
          <Reveal className="mt-14 grid gap-4 md:grid-cols-3">
            {team.map((p, i) => (
              <article key={p.name} data-reveal className="group overflow-hidden rounded-[var(--radius)] bg-paper-deep">
                {/* TODO(client): replace monogram portraits with real team photos. */}
                <div className="relative flex aspect-[4/4.4] items-center justify-center overflow-hidden">
                  <span
                    aria-hidden="true"
                    className={`flex h-[58%] w-[58%] items-center justify-center rounded-full text-[clamp(3rem,6vw,5rem)] font-bold tracking-[-0.06em] text-ivory transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105 ${
                      ["bg-terracotta", "bg-ink", "bg-sage"][i % 3]
                    }`}
                  >
                    {p.initials}
                  </span>
                  <span className="mono absolute left-5 top-5 text-sanguine">0{i + 1}</span>
                </div>
                <div className="border-t border-line p-6">
                  <h3 className="text-2xl font-semibold tracking-[-0.03em]">{p.name}</h3>
                  <p className="mt-1 text-ink-soft">{p.role}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <ClosingCTA />
    </PageTransition>
  );
}
