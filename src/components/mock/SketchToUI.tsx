"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";
import { DeviceFrame, ScreenSketch, ScreenUI } from "./Screen";
import type { ScreenId } from "./screens";

/** A screen that draws itself as a pencil sketch, then is "elevated" into the
 *  finished interface when it scrolls into view. Static UI without motion. */
export function SketchToUI({
  id,
  device,
  className = "",
  start = "top 70%",
  notes = true,
}: {
  id: ScreenId;
  device: "phone" | "desktop";
  className?: string;
  start?: string;
  notes?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!motionAllowed()) return;
      const q = gsap.utils.selector(ref);
      gsap.set(q("[data-ui]"), { clipPath: "inset(100% 0 0 0)" });
      gsap.set(q("[data-sketch]"), { autoAlpha: 1 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start, once: true } });
      tl.fromTo(q(".sk-path"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.1, stagger: 0.025, ease: "power2.inOut" })
        .from(q(".sk-label, .sk-note"), { autoAlpha: 0, y: 2, duration: 0.5, stagger: 0.04 }, 0.4)
        .to(q("[data-ui]"), { clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "expo.inOut" }, "+=0.15")
        .to(q("[data-sketch]"), { autoAlpha: 0, duration: 0.6 }, "<0.5");
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      <DeviceFrame device={device}>
        <div data-sketch className="invisible absolute inset-0 bg-paper">
          <ScreenSketch id={id} showNotes={notes} />
        </div>
        <div data-ui className="absolute inset-0">
          <ScreenUI id={id} />
        </div>
      </DeviceFrame>
    </div>
  );
}
