"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";
import { manifesto } from "@/content/studio";
import { ChapterLabel } from "@/components/ui/Chapter";

/** Four statements, one per scroll step, pinned. Reads as a plain list without motion. */
export function Manifesto({ n = "03" }: { n?: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !motionAllowed()) return;
      el.classList.add("is-pinned");
      const q = gsap.utils.selector(el);
      const items = q("[data-item]");
      const nums = q("[data-num]");
      gsap.set(items, { autoAlpha: 0 });
      gsap.set(items[0], { autoAlpha: 1 });
      gsap.set(nums, { yPercent: 100 });
      gsap.set(nums[0], { yPercent: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "expo.inOut", duration: 1 },
        scrollTrigger: { trigger: el, start: "top top", end: `+=${items.length * 90}%`, pin: true, scrub: 0.6 },
      });
      items.forEach((item, i) => {
        if (i === 0) return;
        const prev = items[i - 1];
        tl.to(prev.querySelector("[data-line]"), { yPercent: -110 }, `s${i}`)
          .to(prev.querySelector("[data-body]"), { autoAlpha: 0, y: -20, duration: 0.6 }, `s${i}`)
          .set(prev, { autoAlpha: 0 }, `s${i}+=1`)
          .set(item, { autoAlpha: 1 }, `s${i}`)
          .from(item.querySelector("[data-line]"), { yPercent: 110 }, `s${i}`)
          .from(item.querySelector("[data-body]"), { autoAlpha: 0, y: 20, duration: 0.6 }, `s${i}+=0.4`)
          .to(nums[i - 1], { yPercent: -100 }, `s${i}`)
          .fromTo(nums[i], { yPercent: 100 }, { yPercent: 0 }, `s${i}`)
          .to(q("[data-bar]"), { scaleX: (i + 1) / items.length }, `s${i}`);
      });
      tl.to({}, { duration: 0.6 });
      return () => el.classList.remove("is-pinned");
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="manifesto paper-deep relative overflow-hidden" aria-labelledby="manifesto-title">
      <div className="wrap flex min-h-[100svh] flex-col justify-center py-24">
        <div className="mb-12 flex items-center justify-between">
          <ChapterLabel n={n}>
            <span id="manifesto-title">What we believe</span>
          </ChapterLabel>
          <p className="mono flex items-center gap-2 text-sanguine" aria-hidden="true">
            <span className="relative inline-block h-[1.2em] w-[2.4em] overflow-hidden text-right">
              {manifesto.map((m) => (
                <span key={m.numeral} data-num className="absolute inset-0">
                  {m.numeral}
                </span>
              ))}
            </span>
            / IV
          </p>
        </div>

        <ol className="manifesto-list">
          {manifesto.map((m) => (
            <li key={m.numeral} data-item className="manifesto-item">
              <p className="mono mb-4 text-sanguine manifesto-static">{m.numeral} / IV</p>
              <p className="overflow-hidden pb-[0.08em]">
                <span data-line className="display block text-[clamp(2.8rem,8.5vw,9.5rem)]">
                  {m.line.split(" ").map((w, i, arr) =>
                    i === arr.length - 1 ? (
                      <span key={i} className="em">
                        {w}
                      </span>
                    ) : (
                      <span key={i}>{w} </span>
                    ),
                  )}
                </span>
              </p>
              <p data-body className="lede mt-8 max-w-[46ch]">
                {m.body}
              </p>
            </li>
          ))}
        </ol>

        <div className="manifesto-bar mt-14 h-px w-full bg-line">
          <div data-bar className="h-px w-full origin-left scale-x-[0.25] bg-terracotta" />
        </div>
      </div>
    </section>
  );
}
