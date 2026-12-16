"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";
import { work } from "@/content/work";
import { DeviceFrame, ScreenUI } from "@/components/mock/Screen";
import { StatusPill } from "./WorkShelf";

/** A typographic index of every project; a preview follows the pointer on hover. */
export function WorkIndex() {
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = preview.current;
    if (!el || !motionAllowed() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX + 30);
      yTo(e.clientY - 120);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    if (!preview.current) return;
    gsap.to(preview.current, { autoAlpha: active === null ? 0 : 1, scale: active === null ? 0.85 : 1, duration: 0.4, ease: "expo.out" });
  }, [active]);

  const current = active !== null ? work[active] : null;

  return (
    <div className="relative" onPointerLeave={() => setActive(null)}>
      <ul className="border-t border-line">
        {work.map((w, i) => (
          <li key={w.slug} onPointerEnter={() => setActive(i)}>
            <Link
              href={`/work/${w.slug}`}
              prefetch={true}
              className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-line py-7 transition-colors duration-300 hover:bg-ivory/60 md:grid-cols-[3rem_1.2fr_1fr_auto] md:py-9"
            >
              <span className="mono text-sanguine">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[clamp(1.8rem,4.2vw,3.8rem)] font-semibold leading-none tracking-[-0.045em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-3">
                {w.name}
              </span>
              <span className="hidden text-ink-soft md:block">{w.kind}</span>
              <StatusPill w={w} />
            </Link>
          </li>
        ))}
      </ul>
      <div ref={preview} className="pointer-events-none fixed left-0 top-0 z-50 hidden w-[300px] opacity-0 md:block" aria-hidden="true">
        {current && (
          <div className="rounded-[1.4rem] bg-paper-deep p-5 shadow-2xl">
            <div className={current.device === "phone" ? "mx-auto w-[44%]" : "w-full"}>
              <DeviceFrame device={current.device}>
                <ScreenUI id={current.screen} />
              </DeviceFrame>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
