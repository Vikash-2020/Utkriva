"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";
import { LETTER_PATHS, MARK_PATH, WORDMARK_VIEWBOX } from "@/lib/brand";

/**
 * The giant wordmark at the foot of every page; letters rise as it scrolls in.
 * variant "logo" draws the real riser wordmark; "text" is the earlier typeset version.
 */
export function BigWord({ variant = "logo" }: { variant?: "logo" | "text" }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (!motionAllowed()) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 95%", once: true } });
      tl.from("[data-letter]", { yPercent: 100, stagger: 0.04, ease: "expo.out", duration: 1.2 });
      if (variant === "logo") {
        // Once the letters are up, the riser lifts out of the U's right stem: a clip
        // that starts at the stem top (-745) opens upwards to the riser tip.
        tl.fromTo(
          "[data-riser-clip]",
          { attr: { y: -745, height: 800 } },
          { attr: { y: -1062, height: 1117 }, ease: "expo.out", duration: 0.9 },
          0.55,
        );
      }
    },
    { scope: ref, dependencies: [variant] },
  );

  if (variant === "text") {
    return (
      <div ref={ref} aria-hidden="true" className="wrap select-none overflow-hidden">
        <div className="flex justify-between text-[21.5vw] font-bold leading-[0.78] tracking-[-0.06em] text-paper/[0.07]">
          {"Utkriva".split("").map((l, i) => (
            <span key={i} data-letter className="inline-block">
              {l}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} aria-hidden="true" className="wrap select-none pb-5 pt-4">
      <svg viewBox={WORDMARK_VIEWBOX} className="block h-auto w-full">
        <defs>
          <clipPath id="bigword-riser-clip">
            <rect data-riser-clip x="0" y="-1062" width="720" height="1117" />
          </clipPath>
        </defs>
        {/* U and riser as one shape, so no seam shows where they meet. */}
        <g data-letter>
          <path d={MARK_PATH} fill="var(--terracotta)" clipPath="url(#bigword-riser-clip)" />
        </g>
        {LETTER_PATHS.map((d, i) => (
          <g key={i} data-letter>
            <path d={d} fill="var(--paper)" fillOpacity="0.07" />
          </g>
        ))}
      </svg>
    </div>
  );
}
