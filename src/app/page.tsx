import type { Metadata } from "next";
import { PageTransition } from "@/components/layout/PageTransition";
import { Hero } from "@/components/sections/home/Hero";
import { SketchToSystem } from "@/components/sections/home/SketchToSystem";
import { Shipped } from "@/components/sections/home/Shipped";
import { Manifesto } from "@/components/sections/home/Manifesto";
import { ServicesStack } from "@/components/sections/ServicesStack";
import { WorkShelf } from "@/components/sections/WorkShelf";
import { NightAI } from "@/components/sections/NightAI";
import { Packages } from "@/components/sections/Packages";
import { Method } from "@/components/sections/Method";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { ChapterLabel } from "@/components/ui/Chapter";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Button } from "@/components/ui/Button";
import { startupReasons } from "@/content/studio";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <SketchToSystem />
      <Shipped />
      <Manifesto />

      <section className="chapter bg-paper" aria-labelledby="build-title">
        <div className="wrap">
          <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <ChapterLabel n="04">What we build</ChapterLabel>
              <SplitReveal id="build-title" className="display h-lg mt-6 max-w-[11ch]">
                The whole product, <span className="em">AI</span> included.
              </SplitReveal>
            </div>
            <p className="lede md:justify-self-end">
              One team for the app, the website, the internal tools, the data and the AI, so nothing gets lost between vendors.
            </p>
          </div>
          <ServicesStack />
        </div>
      </section>

      <WorkShelf
        heading={
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <ChapterLabel n="05">The shelf</ChapterLabel>
              <h2 className="display h-lg-fit mt-6 max-w-[14ch] lg:mt-[clamp(0.75rem,2.5vh,1.5rem)]">
                Built because it <span className="em">should</span> exist.
              </h2>
            </div>
            <p className="max-w-sm text-ink-soft">Products first, contracts second. Each one started as something we wanted to exist.</p>
          </div>
        }
      />

      <NightAI n="06" />

      <section className="chapter paper-deep" aria-labelledby="startups-title">
        <div className="wrap">
          <div className="mb-16 grid gap-10 lg:grid-cols-2 lg:items-end">
            <div>
              <ChapterLabel n="07">Built for startups</ChapterLabel>
              <SplitReveal id="startups-title" className="display h-lg mt-6 max-w-[12ch]">
                Senior engineering, <span className="em">startup</span> pricing.
              </SplitReveal>
            </div>
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {startupReasons.slice(0, 4).map((r) => (
                <li key={r.title} className="border-t border-line pt-4">
                  <p className="font-semibold">{r.title}</p>
                  <p className="mt-1 text-sm text-ink-soft">{r.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <Packages />
          <div className="mt-12 flex justify-center">
            <Button href="/startups" variant="ghost">
              Everything for startups
            </Button>
          </div>
        </div>
      </section>

      <Method n="08" />
      <ClosingCTA />
    </PageTransition>
  );
}
