import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesStack } from "@/components/sections/ServicesStack";
import { Method } from "@/components/sections/Method";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { SketchLens } from "@/components/mock/SketchLens";
import { ChapterLabel } from "@/components/ui/Chapter";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services: Android apps, websites, custom web apps and AI",
  description:
    "One team for Android and mobile apps, websites, custom web apps (EMS, CRM, ERP), dashboards, AI apps and agents, LLM datasets and applied R&D.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <PageTransition>
      <PageHero
        label="What we build"
        title={
          <>
            What you see is the <span className="em">surface.</span>
          </>
        }
        lede={
          <p>
            Every screen we ship sits on a sketch, a data model, an API and, where it earns its place, some AI. Move the lens to see the sketch become the product.
          </p>
        }
      >
        <div className="mx-auto mt-16 max-w-[980px]">
          <SketchLens id="docusense" device="desktop" />
        </div>
      </PageHero>

      <section className="chapter pt-8" aria-labelledby="svc-title">
        <div className="wrap">
          <div className="mb-14">
            <ChapterLabel n="01">Seven disciplines, one team</ChapterLabel>
            <SplitReveal id="svc-title" className="display h-lg mt-6 max-w-[14ch]">
              From the first sketch to the <span className="em">model</span> behind it.
            </SplitReveal>
          </div>
          <ServicesStack />
        </div>
      </section>

      <Method n="02" />
      <ClosingCTA />
    </PageTransition>
  );
}
