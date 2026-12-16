import type { ReactNode } from "react";
import { ChapterLabel } from "@/components/ui/Chapter";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";

/** Standard opening for inner pages: label, big headline, lede, optional aside. */
export function PageHero({
  label,
  title,
  lede,
  aside,
  children,
}: {
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative pb-16 pt-[calc(var(--header-h)+4rem)] md:pb-24 md:pt-[calc(var(--header-h)+7rem)]">
      <div className="wrap">
        <ChapterLabel>{label}</ChapterLabel>
        <SplitReveal as="h1" trigger="none" delay={0.15} className="display h-xl mt-6 max-w-[14ch]">
          {title}
        </SplitReveal>
        {(lede || aside) && (
          <Reveal className="mt-10 grid gap-10 border-t border-line pt-10 md:grid-cols-2 md:items-start" start="top 95%">
            {lede && (
              <div data-reveal className="lede">
                {lede}
              </div>
            )}
            {aside && (
              <div data-reveal className="md:justify-self-end">
                {aside}
              </div>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
