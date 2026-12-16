"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { markReady } from "@/lib/motion";
import { MARK_VIEWBOX, RISER_PATH, U_PATH } from "@/lib/brand";

/** First visit only: the U is drawn in sanguine, filled with terracotta, the riser lifts, then the curtain lifts. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const html = document.documentElement;
    if (!el || html.classList.contains("preloaded")) {
      markReady();
      return;
    }
    const count = el.querySelector<HTMLElement>("[data-count]");
    const n = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        html.classList.add("preloaded");
        try {
          sessionStorage.setItem("utk-seen", "1");
        } catch {}
      },
    });
    const u = el.querySelector("[data-u]");
    const riser = el.querySelector("[data-riser]");
    tl.fromTo(u, { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.75, ease: "power2.inOut" })
      .to(n, { v: 100, duration: 1.05, ease: "power2.inOut", onUpdate: () => count && (count.textContent = String(Math.round(n.v)).padStart(3, "0")) }, 0)
      .to(u, { fillOpacity: 1, strokeOpacity: 0, duration: 0.35, ease: "power2.out" }, 0.6)
      // The riser lifts out of the right stem: the mark's "elevate" moment.
      .fromTo(riser, { scaleY: 0, autoAlpha: 1, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.5, ease: "expo.out" }, 0.82)
      .to(el.querySelector("[data-mark]"), { y: -12, autoAlpha: 0, duration: 0.35, ease: "power2.in" }, 1.12)
      .add(() => markReady(), 1.22)
      .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, 1.17);
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[150] flex items-center justify-center bg-paper"
      style={{ clipPath: "inset(0 0 0% 0)" }}
      aria-hidden="true"
    >
      <div data-mark className="relative flex flex-col items-center gap-6">
        <svg viewBox={MARK_VIEWBOX} className="h-28 w-auto overflow-visible">
          <path data-u d={U_PATH} fill="var(--terracotta)" fillOpacity="0" stroke="var(--sanguine)" strokeWidth="18" strokeLinejoin="round" />
          <path data-riser d={RISER_PATH} fill="var(--terracotta)" style={{ opacity: 0 }} />
        </svg>
        <span data-count className="mono text-sanguine">000</span>
      </div>
    </div>
  );
}
