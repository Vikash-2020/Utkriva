import { Button } from "@/components/ui/Button";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { SketchToUI } from "@/components/mock/SketchToUI";
import { site } from "@/lib/site";

/** "The next product already has a name. Maybe yours." */
export function ClosingCTA({
  title = (
    <>
      The next product already has a name. Maybe <span className="em">yours.</span>
    </>
  ),
}: {
  title?: React.ReactNode;
}) {
  return (
    <section className="chapter relative overflow-hidden bg-paper" aria-labelledby="closing-title">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <SplitReveal id="closing-title" className="display h-lg max-w-[14ch]">
            {title}
          </SplitReveal>
          <p className="lede mt-8">
            Tell us what you want built. If we are not the right team for it, we will say so and point you somewhere better. We reply within a day.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/contact">Start a project</Button>
            <Button href={site.phoneHref} variant="ghost" arrow={false}>
              {site.phone}
            </Button>
          </div>
        </div>
        <div className="mx-auto w-[58%] max-w-[260px] rotate-[4deg]">
          <SketchToUI id="attendance" device="phone" start="top 75%" />
        </div>
      </div>
    </section>
  );
}
