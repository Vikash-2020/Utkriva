"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";

/** Endless horizontal ticker that speeds up with scroll velocity. */
export function Marquee({ children, speed = 50, reverse = false }: { children: ReactNode; speed?: number; reverse?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const track = ref.current?.querySelector<HTMLElement>("[data-track]");
      if (!track || !motionAllowed()) return;
      const half = track.scrollWidth / 2;
      const tween = gsap.fromTo(
        track,
        { x: reverse ? -half : 0 },
        { x: reverse ? 0 : -half, duration: half / speed, ease: "none", repeat: -1 },
      );
      const st = ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = Math.min(Math.abs(self.getVelocity()) / 300, 4);
          gsap.to(tween, { timeScale: 1 + v, duration: 0.2, overwrite: true });
          gsap.to(tween, { timeScale: 1, duration: 1.2, delay: 0.2, overwrite: false });
        },
      });
      return () => st.kill();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className="overflow-hidden" aria-hidden="true">
      <div data-track className="flex w-max whitespace-nowrap">
        <div className="flex">{children}</div>
        <div className="flex">{children}</div>
      </div>
    </div>
  );
}
