"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";
import { method } from "@/content/studio";
import { ChapterLabel } from "@/components/ui/Chapter";

/** Listen → Blueprint → Build → Ship → Grow, with a sanguine line drawn by scroll. */
export function Method({ n = "07" }: { n?: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!motionAllowed()) return;
      const q = gsap.utils.selector(ref);
      gsap.fromTo(
        q("[data-line]"),
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: q("[data-steps]")[0], start: "top 60%", end: "bottom 60%", scrub: true } },
      );
      q("[data-step]").forEach((step) => {
        gsap.from(step.querySelectorAll("[data-fade]"), {
          autoAlpha: 0,
          x: 30,
          stagger: 0.08,
          duration: 1,
          scrollTrigger: { trigger: step, start: "top 75%", once: true },
        });
        const dot = step.querySelector("[data-dot]");
        gsap.to(dot, {
          backgroundColor: "#c67139",
          borderColor: "#c67139",
          color: "#fbf7f0",
          duration: 0.3,
          scrollTrigger: { trigger: step, start: "top 60%", toggleActions: "play none none reverse" },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="chapter bg-paper" aria-labelledby="method-title">
      <div className="wrap grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
          <ChapterLabel n={n}>The method</ChapterLabel>
          <h2 id="method-title" className="display h-lg mt-6 max-w-[10ch]">
            First we <span className="em">listen</span>, then we build.
          </h2>
          <p className="lede mt-8">Five steps, no surprises. You always know what is being built, what it costs and when it ships.</p>
        </div>
        <ol data-steps className="relative">
          <span aria-hidden="true" className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-line" />
          <span aria-hidden="true" data-line className="absolute bottom-6 left-[1.35rem] top-6 w-[1.5px] origin-top bg-sanguine" />
          {method.map((m) => (
            <li key={m.n} data-step className="relative grid grid-cols-[2.75rem_1fr] gap-6 pb-16 last:pb-0">
              <span
                data-dot
                className="mono relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-sanguine/50 bg-paper text-sanguine"
              >
                {m.n}
              </span>
              <div className="pt-1.5">
                <h3 data-fade className="text-[clamp(1.8rem,3vw,2.6rem)] font-semibold leading-none tracking-[-0.04em]">
                  {m.title}
                </h3>
                <p data-fade className="mt-4 max-w-[46ch] text-lg text-ink-soft">
                  {m.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
