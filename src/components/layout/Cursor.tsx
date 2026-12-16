"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";

type Mode = "rest" | "link" | "label";

/* Diameter of the cursor disc in each state. */
const SIZE: Record<Mode, number> = { rest: 18, link: 56, label: 96 };
/* Lens sizes that get a refraction map (the glass is only visible in these states). */
const LENSES = [SIZE.link, SIZE.label] as const;
const GLASS = "saturate(1.2) brightness(1.03)";

/**
 * A displacement map for a liquid-glass lens of `size` pixels: the centre is left
 * untouched, and a band near the rim samples inwards, so content bends at the edge
 * the way it does through a drop of water. Red moves x, green moves y, 128 is neutral.
 */
function lensMap(size: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = ((x + 0.5) / size) * 2 - 1;
      const v = ((y + 0.5) / size) * 2 - 1;
      const r = Math.hypot(u, v);
      const t = Math.min(1, Math.max(0, (r - 0.55) / 0.45));
      const f = r > 1 ? 0 : t * t * (3 - 2 * t);
      const i = (y * size + x) * 4;
      img.data[i] = 128 - u * f * 127;
      img.data[i + 1] = 128 - v * f * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}

/** A small terracotta dot that becomes a liquid-glass lens over links, so the text under it stays readable. */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const el = root.current;
    if (!el || !motionAllowed() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const disc = el.querySelector<HTMLElement>("[data-disc]")!;
    const glass = el.querySelector<HTMLElement>("[data-glass]")!;
    const core = el.querySelector<HTMLElement>("[data-core]")!;
    document.documentElement.classList.add("has-cursor");

    // Refraction maps are drawn once, then the browsers that support SVG backdrop
    // filters (Chromium) bend the edges; others keep the plain glass.
    for (const s of LENSES) el.querySelector(`[data-lens-map="${s}"]`)?.setAttribute("href", lensMap(s));

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    let shown = false;
    let mode: Mode | null = null;

    const setMode = (m: Mode) => {
      if (m === mode) return;
      mode = m;
      const s = SIZE[m];
      gsap.to(disc, { width: s, height: s, marginLeft: -s / 2, marginTop: -s / 2, duration: 0.45, ease: "expo.out", overwrite: true });
      gsap.to(core, { autoAlpha: m === "rest" ? 1 : 0, duration: 0.25, overwrite: true });
      gsap.to(glass, { autoAlpha: m === "rest" ? 0 : 1, duration: 0.3, overwrite: true });
      const f = m === "rest" ? GLASS : `url(#utk-lens-${s}) ${GLASS}`;
      glass.style.setProperty("backdrop-filter", f);
    };
    setMode("rest");

    const move = (e: PointerEvent) => {
      if (!shown) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { autoAlpha: 1, duration: 0.3 });
        shown = true;
      }
      xTo(e.clientX);
      yTo(e.clientY);
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor], a, button, input, textarea, select, label");
      const text = t?.dataset.cursor ?? "";
      setLabel(text);
      const field = t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
      setMode(text ? "label" : t && !field ? "link" : "rest");
    };
    const leave = () => {
      gsap.to(el, { autoAlpha: 0, duration: 0.3 });
      shown = false;
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={root} className="cursor invisible opacity-0" aria-hidden="true">
      <svg width="0" height="0" className="absolute" focusable="false">
        <defs>
          {LENSES.map((s) => (
            <filter key={s} id={`utk-lens-${s}`} x="0" y="0" width={s} height={s} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feImage data-lens-map={s} x="0" y="0" width={s} height={s} preserveAspectRatio="none" result="map" />
              <feDisplacementMap in="SourceGraphic" in2="map" scale={s * 0.15} xChannelSelector="R" yChannelSelector="G" />
            </filter>
          ))}
        </defs>
      </svg>
      <div data-disc className="relative flex items-center justify-center" style={{ width: SIZE.rest, height: SIZE.rest, marginLeft: -SIZE.rest / 2, marginTop: -SIZE.rest / 2 }}>
        <span data-core className="absolute inset-0 rounded-full bg-terracotta" />
        <span data-glass className="cursor-glass invisible absolute inset-0 rounded-full opacity-0" />
        {/* The label hangs just below the lens, so the lens itself never covers text. */}
        {label && (
          <span className="mono absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 !text-[0.65rem] text-paper shadow-md">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
