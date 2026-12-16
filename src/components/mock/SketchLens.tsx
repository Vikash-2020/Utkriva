"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { DeviceFrame, ScreenSketch, ScreenUI } from "./Screen";
import type { ScreenId } from "./screens";

/** Move the lens over the sketch to see the finished product underneath.
 *  Works with mouse, touch and keyboard (arrow keys). */
export function SketchLens({ id, device, className = "" }: { id: ScreenId; device: "phone" | "desktop"; className?: string }) {
  const area = useRef<HTMLDivElement>(null);
  const ui = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0.62, y: 0.45 });

  useEffect(() => {
    const el = area.current;
    if (!el || !ui.current || !ring.current) return;
    const r = () => (window.matchMedia("(hover: none)").matches ? 70 : 110);
    const state = { x: 0, y: 0 };
    // The UI layer sits inside the device frame, so offset the clip circle.
    const off = { x: 0, y: 0 };
    const measure = () => {
      const a = el.getBoundingClientRect();
      const u = ui.current!.getBoundingClientRect();
      off.x = u.left - a.left;
      off.y = u.top - a.top;
    };
    const apply = () => {
      ui.current!.style.clipPath = `circle(${r()}px at ${state.x - off.x}px ${state.y - off.y}px)`;
      gsap.set(ring.current, { x: state.x, y: state.y, width: r() * 2, height: r() * 2 });
    };
    const to = (x: number, y: number, instant = false) => {
      gsap.to(state, { x, y, duration: instant ? 0 : 0.5, ease: "power3.out", onUpdate: apply });
    };
    const place = () => {
      measure();
      const b = el.getBoundingClientRect();
      to(b.width * pos.current.x, b.height * pos.current.y, true);
    };
    place();
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      pos.current = { x: (e.clientX - b.left) / b.width, y: (e.clientY - b.top) / b.height };
      to(e.clientX - b.left, e.clientY - b.top);
    };
    const key = (e: KeyboardEvent) => {
      const d = 0.06;
      const k = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] }[e.key];
      if (!k) return;
      e.preventDefault();
      pos.current = { x: Math.min(1, Math.max(0, pos.current.x + k[0])), y: Math.min(1, Math.max(0, pos.current.y + k[1])) };
      place();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("keydown", key);
    window.addEventListener("resize", place);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("keydown", key);
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <div className={className}>
      <div
        ref={area}
        tabIndex={0}
        role="img"
        aria-label="Interactive lens: a pencil sketch of an app, with the finished interface revealed under the lens. Use the arrow keys to move it."
        className="relative cursor-none touch-none rounded-[1.2rem] focus-visible:outline-offset-8"
        data-cursor=""
      >
        <DeviceFrame device={device}>
          <div className="absolute inset-0 bg-paper">
            <ScreenSketch id={id} />
          </div>
          <div ref={ui} className="absolute inset-0" style={{ clipPath: "circle(0px at 50% 50%)" }}>
            <ScreenUI id={id} />
          </div>
        </DeviceFrame>
        <div
          ref={ring}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-terracotta shadow-[0_0_0_6px_rgba(198,113,57,0.12)]"
        />
      </div>
      <p className="mono mt-5 text-center text-sanguine">Move the lens · sketch above, product beneath</p>
    </div>
  );
}
