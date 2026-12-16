"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";
import { services } from "@/content/services";
import { SketchToUI } from "@/components/mock/SketchToUI";
import { Arrow } from "@/components/ui/Arrow";

/** Services as a stack of sticky cards; each one settles back as the next arrives. */
export function ServicesStack() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!motionAllowed()) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", ref.current);
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.fromTo(card.querySelector("[data-card-inner]"), { scale: 1, filter: "brightness(1)" }, {
          scale: 0.92,
          filter: "brightness(0.95)",
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top top+=120", scrub: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative">
      {services.map((s, i) => (
        <article
          key={s.slug}
          data-card
          className="sticky mb-8 last:mb-0"
          style={{ top: `calc(var(--header-h) + ${i * 14}px)` }}
          aria-labelledby={`svc-${s.slug}`}
        >
          <div
            data-card-inner
            className="grid origin-top gap-10 overflow-hidden rounded-[var(--radius)] border border-line bg-ivory p-7 shadow-[0_30px_60px_-40px_rgba(30,37,41,0.35)] md:grid-cols-[1.1fr_1fr] md:p-12"
          >
            <div className="flex flex-col">
              <p className="mono text-sanguine">{s.number} / 07</p>
              <h3 id={`svc-${s.slug}`} className="display h-md mt-4">
                {s.title}
              </h3>
              <p className="mt-5 max-w-[42ch] text-lg text-ink-soft">{s.short}</p>
              <ul className="mt-7 flex flex-wrap gap-2">
                {s.deliverables.slice(0, 4).map((d) => (
                  <li key={d} className="rounded-full border border-line px-3.5 py-1.5 text-sm text-ink-soft">
                    {d}
                  </li>
                ))}
              </ul>
              <Link
                href={`/services/${s.slug}`}
                prefetch={true}
                className="group mt-auto inline-flex items-center gap-2 pt-10 font-semibold"
                data-cursor="Explore"
              >
                <span className="link-draw">Explore {s.title}</span>
                <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="flex items-center justify-center rounded-[calc(var(--radius)-6px)] bg-paper p-6 md:p-10">
              <SketchToUI
                id={s.screen}
                device={s.device}
                notes={false}
                className={s.device === "phone" ? "w-[42%] min-w-[150px]" : "w-full"}
              />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
