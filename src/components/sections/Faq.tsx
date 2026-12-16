/** Accessible FAQ built on <details>; the answer text stays in the HTML for search engines. */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[clamp(1.15rem,1.8vw,1.5rem)] font-semibold tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
            {f.q}
            <span
              aria-hidden="true"
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition-colors duration-300 group-open:border-terracotta group-open:bg-terracotta group-open:text-ivory"
            >
              <span className="absolute h-[1.5px] w-3.5 bg-current" />
              <span className="absolute h-3.5 w-[1.5px] bg-current transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
            </span>
          </summary>
          <p className="max-w-[62ch] pb-7 text-lg text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqLd(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
