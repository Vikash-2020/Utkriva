"use client";

import { useEffect, useId, useRef, useState } from "react";

type Prefs = { motion?: "off"; text?: "large" };
const KEY = "utk-prefs";

function read(): Prefs {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

/** Reading preferences: stop animations and larger text, remembered on this device. */
export function ReadingPrefs({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  // The panel only renders after a click, so reading storage here cannot cause a hydration mismatch.
  const [prefs, setPrefs] = useState<Prefs>(() => (typeof window === "undefined" ? {} : read()));
  const panelId = useId();
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  const save = (next: Prefs) => {
    setPrefs(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const toggleText = () => {
    const next: Prefs = { ...prefs, text: prefs.text === "large" ? undefined : "large" };
    save(next);
    if (next.text) document.documentElement.dataset.text = "large";
    else delete document.documentElement.dataset.text;
    window.dispatchEvent(new Event("resize"));
  };

  const toggleMotion = () => {
    save({ ...prefs, motion: prefs.motion === "off" ? undefined : "off" });
    // Animations are set up on load, so a reload applies the change everywhere.
    window.location.reload();
  };

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="link-draw text-sm"
      >
        Reading preferences
      </button>
      {open && (
        <div id={panelId} className="absolute bottom-full left-0 z-50 mb-3 w-72 rounded-2xl border border-line bg-ivory p-4 text-ink shadow-xl">
          <p className="mono mb-3 text-sanguine">Reading preferences</p>
          <Toggle checked={prefs.motion === "off"} onChange={toggleMotion} label="Stop animations" hint="Reloads the page" />
          <Toggle checked={prefs.text === "large"} onChange={toggleText} label="Larger text" />
        </div>
      )}
    </div>
  );
}

function Toggle({ checked, onChange, label, hint }: { checked: boolean; onChange: () => void; label: string; hint?: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className="flex w-full items-center justify-between gap-4 rounded-xl px-2 py-2.5 text-left hover:bg-paper"
    >
      <span>
        <span className="block text-[0.95rem] font-semibold">{label}</span>
        {hint && <span className="block text-xs text-ink-soft">{hint}</span>}
      </span>
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-terracotta" : "bg-ink/20"}`}>
        <span className={`absolute top-1 h-4 w-4 rounded-full bg-ivory transition-transform ${checked ? "translate-x-6" : "translate-x-1"}`} />
      </span>
    </button>
  );
}
