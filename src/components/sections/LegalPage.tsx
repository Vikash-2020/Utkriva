import type { ReactNode } from "react";
import { PageTransition } from "@/components/layout/PageTransition";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <PageTransition>
      <article className="pb-28 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
        <div className="wrap max-w-[1100px]">
          <p className="mono text-sanguine">Last updated {updated}</p>
          <h1 className="display h-lg mt-6">{title}</h1>
          <div className="prose-utk mt-12 border-t border-line pt-6">{children}</div>
        </div>
      </article>
    </PageTransition>
  );
}
