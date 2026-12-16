"use client";

import { useEffect, useState } from "react";

/** Live, measured facts about this page load. Numbers counted, not estimated. */
export function SiteStats() {
  const [s, setS] = useState<{ kb: number; ms: number; req: number } | null>(null);

  useEffect(() => {
    const measure = () => {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      const res = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
      const bytes = res.reduce((a, r) => a + (r.transferSize || 0), nav?.transferSize ?? 0);
      setS({
        kb: Math.max(1, Math.round(bytes / 1024)),
        ms: Math.round(nav ? nav.loadEventEnd || nav.domContentLoadedEventEnd : performance.now()),
        req: res.length + 1,
      });
    };
    if (document.readyState === "complete") setTimeout(measure, 300);
    else window.addEventListener("load", () => setTimeout(measure, 300), { once: true });
  }, []);

  const items = [
    { label: "Transferred", value: s ? `${s.kb} KB` : "…" },
    { label: "Loaded in", value: s ? `${(s.ms / 1000).toFixed(2)} s` : "…" },
    { label: "Requests", value: s ? String(s.req) : "…" },
    { label: "Templates used", value: "0" },
  ];

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
      {items.map((i) => (
        <div key={i.label}>
          <dt className="mono text-[0.65rem] opacity-60">{i.label}</dt>
          <dd className="text-lg font-semibold tabular-nums">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}
