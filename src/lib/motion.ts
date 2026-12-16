"use client";

/** True when the visitor allows motion: no OS reduced-motion setting and the
 *  site's own "stop animations" preference is not switched on. */
export function motionAllowed(): boolean {
  if (typeof window === "undefined") return false;
  if (document.documentElement.dataset.motion === "off") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Heavier effects (WebGL) are skipped on low-power devices and save-data. */
export function richEffectsAllowed(): boolean {
  if (!motionAllowed()) return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return false;
  if ((nav.deviceMemory ?? 8) < 4 && (nav.hardwareConcurrency ?? 8) <= 4) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/* The preloader announces when the page is ready for intro animations. */
const READY = "utk:ready";

export function markReady() {
  (window as unknown as { __utkReady?: boolean }).__utkReady = true;
  window.dispatchEvent(new Event(READY));
}

export function onReady(cb: () => void): () => void {
  if ((window as unknown as { __utkReady?: boolean }).__utkReady) {
    cb();
    return () => {};
  }
  window.addEventListener(READY, cb, { once: true });
  return () => window.removeEventListener(READY, cb);
}
