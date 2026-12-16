"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";
import { work, type Work } from "@/content/work";
import { DeviceFrame, ScreenUI } from "@/components/mock/Screen";
import { Arrow } from "@/components/ui/Arrow";

const statusTone: Record<Work["status"], string> = {
  live: "bg-sage text-ivory",
  ongoing: "bg-terracotta text-ivory",
  nearing: "bg-ember text-ink",
  building: "bg-paper-deep text-ink",
};

export function StatusPill({ w }: { w: Work }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${statusTone[w.status]}`}>
      {w.status === "live" && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ivory" aria-hidden="true" />}
      {w.statusLabel}
    </span>
  );
}

/** "The shelf": work walks sideways as you scroll down. Swipe on touch screens. */
export function WorkShelf({ heading }: { heading: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!motionAllowed()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const track = ref.current!.querySelector<HTMLElement>("[data-track]")!;
        const distance = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-tilt]", track).forEach((card) => {
          gsap.fromTo(
            card,
            { rotate: 1, y: 24 },
            {
              rotate: -1,
              y: -12,
              ease: "none",
              scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative overflow-hidden bg-paper lg:flex lg:h-[100svh] lg:flex-col lg:justify-center-safe" aria-label="Our work">
      <div className="wrap pb-10 pt-24 lg:pb-[clamp(1rem,3vh,2.5rem)] lg:pt-[clamp(1.5rem,8vh,calc(var(--header-h)+1rem))]">{heading}</div>
      <div
        data-track
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-[var(--gutter)] pb-16 lg:w-max lg:snap-none lg:overflow-visible lg:pb-0"
      >
        {work.map((w, i) => (
          <Link
            key={w.slug}
            href={`/work/${w.slug}`}
            prefetch={true}
            data-cursor="View"
            className="group w-[82vw] shrink-0 snap-start sm:w-[56vw] lg:w-[min(38vw,560px,calc((100svh-27rem)*1.18))]"
          >
            <article data-tilt className="flex h-full flex-col">
              <div className="relative flex aspect-[4/3.4] items-center justify-center overflow-hidden rounded-[var(--radius)] bg-paper-deep p-8 transition-colors duration-500 group-hover:bg-[#e7d9c3]">
                <span className="mono absolute left-5 top-5 text-sanguine">{String(i + 1).padStart(2, "0")}</span>
                <div className="absolute right-5 top-5">
                  <StatusPill w={w} />
                </div>
                <div className={`transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-2 group-hover:scale-[1.03] ${w.device === "phone" ? "w-[36%]" : "w-[88%]"}`}>
                  <DeviceFrame device={w.device}>
                    <ScreenUI id={w.screen} />
                  </DeviceFrame>
                </div>
              </div>
              <div className="flex items-start justify-between gap-4 pt-5">
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em]">{w.name}</h3>
                  <p className="mt-1 text-ink-soft">{w.oneLiner}</p>
                </div>
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                  <Arrow />
                </span>
              </div>
              <p className="mono mt-3 text-ink-soft">{w.kind}</p>
            </article>
          </Link>
        ))}

        <Link href="/contact" data-cursor="Start" className="group w-[82vw] shrink-0 snap-start sm:w-[56vw] lg:w-[min(38vw,560px,calc((100svh-27rem)*1.18))] lg:mr-[var(--gutter)]">
          <article data-tilt className="flex h-full flex-col">
            <div className="relative flex aspect-[4/3.4] flex-col items-center justify-center gap-4 rounded-[var(--radius)] border-[1.5px] border-dashed border-sanguine/60 p-8 text-center transition-colors duration-500 group-hover:bg-ivory">
              <span className="mono text-sanguine">{String(work.length + 1).padStart(2, "0")}</span>
              <p className="font-serif text-[clamp(2.2rem,3.5vw,3.4rem)] italic leading-none text-sanguine">Your product goes here.</p>
              <p className="max-w-[28ch] text-ink-soft">The next thing on this shelf already has a name. Maybe yours.</p>
            </div>
            <div className="flex items-center justify-between pt-5">
              <h3 className="text-2xl font-semibold tracking-[-0.03em]">Start a project</h3>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta text-ivory">
                <Arrow />
              </span>
            </div>
          </article>
        </Link>
      </div>
    </section>
  );
}
