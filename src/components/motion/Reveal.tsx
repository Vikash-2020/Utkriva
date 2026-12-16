"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";

/** Fades and lifts children marked with data-reveal, staggered, when the block scrolls in. */
export function Reveal({
  as: Tag = "div",
  children,
  className,
  y = 36,
  stagger = 0.08,
  start = "top 85%",
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  y?: number;
  stagger?: number;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (!ref.current || !motionAllowed()) return;
      const items = ref.current.querySelectorAll<HTMLElement>("[data-reveal]");
      const targets = items.length ? Array.from(items) : [ref.current];
      gsap.from(targets, {
        y,
        autoAlpha: 0,
        duration: 1.1,
        stagger,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start, once: true },
      });
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
