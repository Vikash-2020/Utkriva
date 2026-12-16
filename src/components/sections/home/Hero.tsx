"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { motionAllowed, onReady } from "@/lib/motion";
import { HeroParticles } from "@/components/three/Lazy3D";
import { Button } from "@/components/ui/Button";
import { MARK_PATH, MARK_VIEWBOX } from "@/lib/brand";

function Poster() {
  // Static stand-in for the particle mark: the riser U filled with terracotta dots.
  return (
    <svg viewBox={MARK_VIEWBOX} className="absolute left-1/2 top-1/2 h-[82%] max-h-[600px] w-auto -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
      <defs>
        <pattern id="hero-poster-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="5.2" fill="var(--terracotta)" />
        </pattern>
      </defs>
      <path d={MARK_PATH} fill="url(#hero-poster-dots)" />
    </svg>
  );
}

/** Distance from `el` to the top of `ancestor`, ignoring transforms (so scroll parallax doesn't skew it). */
function offsetWithin(el: HTMLElement, ancestor: HTMLElement) {
  let y = 0;
  let n: HTMLElement | null = el;
  while (n && n !== ancestor) {
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return y;
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  // The mark's canvas fits between the top label row and the content below it:
  // the horizontal rule on larger screens, the headline on phones. So the mark never touches text.
  useEffect(() => {
    const el = ref.current;
    const row = el?.querySelector<HTMLElement>("[data-hero-top]");
    const title = el?.querySelector<HTMLElement>("[data-title]");
    const rule = el?.querySelector<HTMLElement>("[data-rule]");
    if (!el || !row || !title || !rule) return;
    const update = () => {
      const h = el.offsetHeight;
      el.style.setProperty("--hero-ceiling", `${offsetWithin(row, el) + row.offsetHeight + 16}px`);
      el.style.setProperty("--hero-title-floor", `${h - offsetWithin(title, el) + 12}px`);
      el.style.setProperty("--hero-floor", `${h - offsetWithin(rule, el) + 24}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (!motionAllowed()) return;
      const q = gsap.utils.selector(el);
      const title = q("[data-title]")[0] as HTMLElement;
      let split: SplitText | null = null;

      const off = onReady(() => {
        split = SplitText.create(title, { type: "lines", mask: "lines" });
        gsap.set(q("[data-intro]"), { visibility: "visible" });
        const tl = gsap.timeline();
        tl.from(split.lines, { yPercent: 120, rotate: 3, duration: 1.4, stagger: 0.12, ease: "expo.out" })
          .from(q("[data-fade]"), { autoAlpha: 0, y: 24, duration: 1.1, stagger: 0.08, ease: "expo.out" }, 0.35)
          .from(q("[data-rule]"), { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.inOut" }, 0.1);
      });

      // As the hero leaves, the headline drifts up and fades a little.
      gsap.to(q("[data-parallax]"), {
        yPercent: -18,
        autoAlpha: 0.2,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });

      return () => {
        off();
        split?.revert();
      };
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[var(--header-h)]" aria-labelledby="hero-title">
      <div
        className="absolute inset-x-0 bottom-[var(--hero-title-floor,55%)] top-[var(--hero-ceiling,9rem)] md:bottom-[var(--hero-floor,14rem)] md:left-[50%]"
        aria-hidden="true"
      >
        <HeroParticles trigger={ref} poster={<Poster />} />
      </div>

      <div className="wrap relative flex flex-1 flex-col justify-between pb-10 pt-8 md:pb-14">
        <div data-intro data-hero-top className="flex items-start justify-between gap-6">
          <p data-fade className="mono text-sanguine">
            Engineering studio · India
          </p>
          <p data-fade className="mono hidden text-right text-ink-soft sm:block">
            Apps · Web · Custom software · AI
          </p>
        </div>

        <div data-parallax className="relative mt-auto">
          <h1 id="hero-title" data-intro data-title className="display h-xl max-w-[11ch]">
            Your idea, <span className="em">built</span> to run.
          </h1>
          <div data-intro data-rule className="my-8 h-px w-full bg-line md:my-10" />
          <div data-intro className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p data-fade className="lede">
              We build Android apps, websites, custom web software and AI that ship to production, at a price a startup can say yes to.
            </p>
            <div data-fade className="flex flex-wrap gap-3">
              <Button href="/work" cursor="View">
                See the work
              </Button>
              <Button href="/contact" variant="ghost">
                Start a project
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
