"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";
import { DeviceFrame, ScreenSketch, ScreenUI } from "@/components/mock/Screen";
import { ChapterLabel } from "@/components/ui/Chapter";

const steps = [
  { k: "Sketch", body: "Every product starts as lines on paper. We draw yours with you before anyone writes code." },
  { k: "Blueprint", body: "Screens, data and the smallest version worth building, agreed with a fixed quote." },
  { k: "Build", body: "Weekly slices you can click. The sketch fills in, screen by screen." },
  { k: "Ship", body: "Live on the Play Store or the web, with the keys in your name." },
];

/** The signature chapter: scroll draws a sketch, then elevates it into a real app. */
export function SketchToSystem() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !motionAllowed()) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add("(min-width: 0px)", () => {
        gsap.set(q("[data-phone-ui]"), { clipPath: "inset(100% 0 0 0)" });
        gsap.set(q("[data-desk-ui]"), { clipPath: "inset(0 100% 0 0)" });
        gsap.set(q("[data-sketch]"), { autoAlpha: 1 });
        gsap.set(q("[data-step]"), { autoAlpha: 0.25 });
        gsap.set(q("[data-step]")[0], { autoAlpha: 1 });

        let current = 0;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=300%",
            pin: q("[data-stage]")[0],
            scrub: 0.8,
            onUpdate: () => {
              const t = tl.time();
              const i = t < 1.2 ? 0 : t < 1.7 ? 1 : t < 3.1 ? 2 : 3;
              if (i !== current) {
                current = i;
                setStep(i);
              }
            },
          },
        });

        const setStep = (i: number) => {
          q("[data-step]").forEach((s, j) => gsap.to(s, { autoAlpha: j === i ? 1 : 0.25, duration: 0.4, overwrite: true }));
          const bar = q("[data-progress]")[0];
          gsap.to(bar, { scaleY: (i + 1) / steps.length, duration: 0.5, overwrite: true });
        };

        tl.fromTo(q("[data-phone] .sk-path"), { drawSVG: "0%" }, { drawSVG: "100%", stagger: 0.02, duration: 1 })
          .from(q("[data-phone] .sk-label, [data-phone] .sk-note"), { autoAlpha: 0, stagger: 0.03, duration: 0.3 }, 0.5)
          .fromTo(q("[data-desk] .sk-path"), { drawSVG: "0%" }, { drawSVG: "100%", stagger: 0.015, duration: 1 }, 0.4)
          .from(q("[data-desk] .sk-label, [data-desk] .sk-note"), { autoAlpha: 0, stagger: 0.02, duration: 0.3 }, 0.9)
          .to(q("[data-phone-ui]"), { clipPath: "inset(0% 0 0 0)", duration: 1, ease: "power2.inOut" }, 1.6)
          .to(q("[data-phone] [data-sketch]"), { autoAlpha: 0, duration: 0.4 }, 2.2)
          .to(q("[data-desk-ui]"), { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "power2.inOut" }, 2.1)
          .to(q("[data-desk] [data-sketch]"), { autoAlpha: 0, duration: 0.4 }, 2.8)
          .to(q("[data-phone]"), { yPercent: -6, rotate: -3, duration: 0.8, ease: "power2.out" }, 3.1)
          .to(q("[data-desk]"), { yPercent: -3, rotate: 1.5, duration: 0.8, ease: "power2.out" }, 3.1)
          .from(q("[data-shipped]"), { autoAlpha: 0, scale: 0.6, rotate: -12, duration: 0.4, ease: "back.out(2)" }, 3.3)
          .to({}, { duration: 0.4 });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative bg-paper" aria-labelledby="sketch-title">
      {/* On large screens every size below also follows screen height, so all four steps fit while pinned. */}
      <div data-stage className="relative flex min-h-[100svh] items-center overflow-hidden py-20 lg:py-[clamp(1.5rem,5vh,6rem)]">
        <div className="wrap grid w-full items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="order-2 lg:order-1">
            <ChapterLabel n="01">From sketch to system</ChapterLabel>
            <h2 id="sketch-title" className="display h-lg-fit mt-4 max-w-[12ch] lg:mt-[clamp(0.75rem,2.5vh,1.5rem)]">
              We draw it. Then we <span className="em">ship</span> it.
            </h2>
            <ol className="relative mt-6 space-y-3 pl-6 lg:mt-[clamp(1rem,3.5vh,2.5rem)] lg:space-y-[clamp(0.5rem,1.8vh,1.5rem)]">
              <span aria-hidden="true" className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-px bg-line" />
              <span
                aria-hidden="true"
                data-progress
                className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-px origin-top scale-y-[0.25] bg-terracotta"
              />
              {steps.map((s, i) => (
                <li key={s.k} data-step className="max-w-md">
                  <p className="flex items-baseline gap-3 text-xl font-semibold tracking-tight">
                    <span className="mono text-sanguine">0{i + 1}</span>
                    {s.k}
                  </p>
                  <p className="mt-1 hidden text-ink-soft sm:block">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative order-1 mx-auto flex w-full max-w-[720px] items-end justify-center gap-[4%] pb-6 lg:order-2">
            <div data-desk className="relative w-[70%] self-center">
              <DeviceFrame device="desktop">
                <div data-sketch className="invisible absolute inset-0 bg-paper">
                  <ScreenSketch id="libify" />
                </div>
                <div data-desk-ui className="absolute inset-0">
                  <ScreenUI id="libify" />
                </div>
              </DeviceFrame>
            </div>
            <div data-phone className="relative z-10 -ml-[14%] w-[30%] min-w-[130px]">
              <DeviceFrame device="phone">
                <div data-sketch className="invisible absolute inset-0 bg-paper">
                  <ScreenSketch id="briefly" />
                </div>
                <div data-phone-ui className="absolute inset-0">
                  <ScreenUI id="briefly" />
                </div>
              </DeviceFrame>
              <span
                data-shipped
                className="absolute -right-6 -top-6 flex h-20 w-20 rotate-12 items-center justify-center rounded-full bg-terracotta text-center font-serif text-lg italic leading-none text-ivory shadow-lg"
              >
                Shipped
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
