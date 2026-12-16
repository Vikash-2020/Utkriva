export function Arrow({ className = "", dir = "right" }: { className?: string; dir?: "right" | "up-right" | "down" }) {
  const rot = dir === "up-right" ? "-rotate-45" : dir === "down" ? "rotate-90" : "";
  return (
    <svg viewBox="0 0 24 24" className={`h-[1em] w-[1em] ${rot} ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
