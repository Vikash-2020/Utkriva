"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { richEffectsAllowed } from "@/lib/motion";

const ParticleU = dynamic(() => import("./ParticleU"), { ssr: false });
const EmberField = dynamic(() => import("./EmberField"), { ssr: false });

/** null while undecided, then whether this device gets WebGL. */
function useRich() {
  const [rich, setRich] = useState<boolean | null>(null);
  useEffect(() => {
    // Load WebGL after the page is interactive so it never delays the first paint.
    const go = () => setRich(richEffectsAllowed());
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 1200 });
    else setTimeout(go, 400);
  }, []);
  return rich;
}

/**
 * The hero's particle mark, with a static poster for devices that skip WebGL.
 * The poster never shows first and then vanishes: while undecided nothing is drawn,
 * so the particle stroke is the first time the mark appears. Without JavaScript the poster shows.
 */
export function HeroParticles({ trigger, poster }: { trigger: RefObject<HTMLElement | null>; poster: ReactNode }) {
  const rich = useRich();
  if (rich === null) return <noscript>{poster}</noscript>;
  return rich ? <ParticleU trigger={trigger} /> : <>{poster}</>;
}

export function NightEmbers() {
  const rich = useRich();
  return rich ? <EmberField /> : null;
}
