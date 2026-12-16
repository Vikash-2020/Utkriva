import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/sections/PageHero";
import { Packages } from "@/components/sections/Packages";
import { Method } from "@/components/sections/Method";
import { Faq, faqLd } from "@/components/sections/Faq";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { ChapterLabel } from "@/components/ui/Chapter";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { startupFaq, startupReasons } from "@/content/studio";
import { JsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "MVP development for startups: apps, web and AI at startup pricing",
  description:
    "Launch your MVP with a senior team from India: Android apps, web apps and AI features, fixed quotes, weekly working slices and full ownership of your code.",
  path: "/startups",
});

export default function StartupsPage() {
  return (
    <PageTransition>
      <JsonLd data={faqLd(startupFaq)} />
      <PageHero
        label="Built for startups"
        title={
          <>
            Your first version, built like it is your <span className="em">last.</span>
          </>
        }
        lede={
          <p>
            Senior engineering at a price a startup can say yes to. A fixed quote after one call, a working slice in weeks, and the code in your name from day one.
          </p>
        }
        aside={<Button href="/contact?type=startup">Get a fixed quote</Button>}
      />

      <section className="pb-24" aria-labelledby="why-title">
        <div className="wrap">
          <h2 id="why-title" className="sr-only">
            Why startups choose Utkriva
          </h2>
          <Reveal className="grid gap-px overflow-hidden rounded-[var(--radius)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {startupReasons.map((r, i) => (
              <div key={r.title} data-reveal className="flex flex-col gap-6 bg-paper p-7">
                <span className="mono text-sanguine">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-xl font-semibold tracking-[-0.02em]">{r.title}</p>
                  <p className="mt-3 text-ink-soft">{r.body}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="chapter paper-deep" aria-labelledby="pkg-title">
        <div className="wrap">
          <div className="mb-14 grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <ChapterLabel n="01">Ways to work together</ChapterLabel>
              <SplitReveal id="pkg-title" className="display h-lg mt-6 max-w-[12ch]">
                Pick a <span className="em">shape.</span> We quote the size.
              </SplitReveal>
            </div>
            <p className="lede md:justify-self-end">
              Every product is different, so every quote is fixed and specific. These are the three shapes most startups start from.
            </p>
          </div>
          <Packages />
        </div>
      </section>

      <Method n="02" />

      <section className="chapter pt-0" aria-labelledby="faq-title">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <ChapterLabel n="03">Founder questions</ChapterLabel>
            <h2 id="faq-title" className="display h-md mt-5">
              The <span className="em">honest</span> answers.
            </h2>
          </div>
          <Faq items={startupFaq} />
        </div>
      </section>

      <ClosingCTA
        title={
          <>
            Bring the idea. We will bring the <span className="em">sketchbook.</span>
          </>
        }
      />
    </PageTransition>
  );
}
