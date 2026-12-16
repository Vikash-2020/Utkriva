import type { ReactNode } from "react";

/** A numbered chapter label, e.g. "03 — The shelf". */
export function ChapterLabel({ n, children, className = "" }: { n?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`mono flex items-center gap-3 text-sanguine ${className}`}>
      {n && <span>{n}</span>}
      {n && <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />}
      <span>{children}</span>
    </p>
  );
}

export function NightLabel({ n, children, className = "" }: { n?: string; children: ReactNode; className?: string }) {
  return <ChapterLabel n={n} className={`!text-ember ${className}`}>{children}</ChapterLabel>;
}
