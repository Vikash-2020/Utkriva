"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** "scroll" waits for the element to enter the viewport. */
  trigger?: "scroll" | "none";
  delay?: number;
  by?: "lines" | "words";
  id?: string;
};

/** Headline reveal: each line rises out of a mask. */
export function SplitReveal({ as: Tag = "h2", children, className, trigger = "scroll", delay = 0, by = "lines", id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!ref.current || !motionAllowed()) return;
      const el = ref.current;
      const split = SplitText.create(el, {
        type: by === "lines" ? "lines" : "words,lines",
        mask: "lines",
        autoSplit: true,
        linesClass: "split-line",
        onSplit(self) {
          return gsap.from(by === "lines" ? self.lines : self.words, {
            yPercent: 115,
            rotate: 2.5,
            duration: 1.1,
            stagger: by === "lines" ? 0.09 : 0.035,
            delay,
            ease: "expo.out",
            scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 88%", once: true } : undefined,
          });
        },
      });
      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
