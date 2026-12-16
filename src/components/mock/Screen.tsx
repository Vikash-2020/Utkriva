import type { CSSProperties, ReactNode } from "react";
import { gridSize, screens, type Block, type ScreenId, type Tone } from "./screens";

/* ------------------------------------------------------------------ helpers */

// Deterministic PRNG so the sketch jitter is identical on server and client.
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

const f = (n: number) => Math.round(n * 100) / 100;

const toneBg: Record<Tone, string> = {
  accent: "var(--terracotta)",
  ink: "var(--ink)",
  soft: "var(--paper-deep)",
  ember: "var(--ember)",
  sage: "var(--sage)",
  ivory: "#ffffff",
};

/* ------------------------------------------------------------------ device frame */

export function DeviceFrame({
  device,
  children,
  className = "",
  style,
}: {
  device: "phone" | "desktop";
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  if (device === "phone") {
    return (
      <div
        className={`relative rounded-[2.6rem] bg-ink p-[3.2%] shadow-[0_40px_80px_-30px_rgba(30,37,41,0.45)] ${className}`}
        style={{ aspectRatio: "100 / 206", ...style }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-ivory">{children}</div>
        <div className="absolute left-1/2 top-[2.4%] h-[2.2%] w-[26%] -translate-x-1/2 rounded-full bg-ink" />
      </div>
    );
  }
  return (
    <div
      className={`relative overflow-hidden rounded-[1.1rem] border border-line bg-ivory shadow-[0_40px_80px_-40px_rgba(30,37,41,0.45)] ${className}`}
      style={style}
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-line bg-paper px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-terracotta/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-ember/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-sage/70" />
      </div>
      <div style={{ aspectRatio: "160 / 100" }} className="relative">
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ finished UI */

export function ScreenUI({ id }: { id: ScreenId }) {
  const layout = screens[id];
  const { W, H } = gridSize(layout.device);
  const r = rng(hash(id));
  const pos = (b: Block): CSSProperties => ({
    position: "absolute",
    left: `${(b.x / W) * 100}%`,
    top: `${(b.y / H) * 100}%`,
    width: `${(b.w / W) * 100}%`,
    height: `${(b.h / H) * 100}%`,
  });
  // Text sizes scale with the screen width (container query units).
  const cq = (units: number) => `${f((units / W) * 100)}cqw`;

  return (
    <div className="absolute inset-0 select-none" style={{ containerType: "inline-size" }} aria-hidden="true">
      {layout.blocks.map((b, i) => {
        const key = `${id}-${i}`;
        switch (b.k) {
          case "bar":
            return <div key={key} style={{ ...pos(b), background: toneBg[b.tone ?? "soft"] }} />;
          case "title":
            return (
              <div
                key={key}
                style={{
                  ...pos(b),
                  fontSize: cq(b.h * 0.78),
                  lineHeight: 1,
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: b.tone === "ivory" ? "var(--ivory)" : "var(--ink)",
                  whiteSpace: "nowrap",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {b.label}
              </div>
            );
          case "text": {
            const n = b.lines ?? 3;
            return (
              <div key={key} style={{ ...pos(b), display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                {Array.from({ length: n }).map((_, j) => (
                  <span
                    key={j}
                    style={{
                      display: "block",
                      height: cq(Math.min(2.2, (b.h / n) * 0.42)),
                      width: `${j === n - 1 && n > 1 ? 45 + r() * 20 : 78 + r() * 22}%`,
                      borderRadius: 99,
                      background: b.tone === "ivory" ? "rgba(251,247,240,0.28)" : "rgba(30,37,41,0.13)",
                    }}
                  />
                ))}
              </div>
            );
          }
          case "img":
            return (
              <div
                key={key}
                style={{
                  ...pos(b),
                  borderRadius: cq(3),
                  overflow: "hidden",
                  background:
                    b.tone === "ember"
                      ? "radial-gradient(120% 90% at 30% 20%, #ffd7a8 0%, #ffb469 35%, #c67139 75%, #7a3a1c 100%)"
                      : "radial-gradient(120% 90% at 70% 10%, #f3b98b 0%, #c67139 45%, #5b2e17 100%)",
                  display: "flex",
                  alignItems: "flex-end",
                  padding: cq(3),
                  color: "var(--ivory)",
                  fontSize: cq(3.4),
                  fontWeight: 600,
                }}
              >
                <span style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 50%, rgba(13,17,20,0.35))" }} />
                <span style={{ position: "relative" }}>{b.label}</span>
              </div>
            );
          case "pill":
            return (
              <div
                key={key}
                style={{
                  ...pos(b),
                  borderRadius: 999,
                  background: toneBg[b.tone ?? "soft"],
                  color: b.tone === "soft" || b.tone === "ember" ? "var(--ink)" : "var(--ivory)",
                  fontSize: cq(b.h * 0.36),
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  whiteSpace: "nowrap",
                }}
              >
                {b.label}
              </div>
            );
          case "avatar":
            return <div key={key} style={{ ...pos(b), borderRadius: 999, background: toneBg[b.tone ?? "accent"] }} />;
          case "input":
            return (
              <div
                key={key}
                style={{
                  ...pos(b),
                  borderRadius: cq(2.4),
                  border: "1px solid rgba(30,37,41,0.16)",
                  background: "#fff",
                  color: "var(--ink-soft)",
                  fontSize: cq(Math.min(b.h * 0.34, 4)),
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: cq(3),
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                }}
              >
                {b.label}
              </div>
            );
          case "card": {
            const n = b.lines ?? 0;
            const tinted = b.tone === "accent" || b.tone === "sage";
            return (
              <div
                key={key}
                style={{
                  ...pos(b),
                  borderRadius: cq(2.6),
                  background: tinted ? toneBg[b.tone!] : "#fff",
                  border: tinted ? "none" : "1px solid rgba(30,37,41,0.1)",
                  boxShadow: "0 6px 18px -10px rgba(30,37,41,0.25)",
                  padding: cq(2.6),
                  display: "flex",
                  flexDirection: "column",
                  gap: cq(1.8),
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    fontSize: cq(layout.device === "phone" ? 3.6 : 2.6),
                    fontWeight: 650,
                    color: tinted ? "var(--ivory)" : "var(--ink)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {b.label}
                </span>
                {Array.from({ length: n }).map((_, j) => (
                  <span
                    key={j}
                    style={{
                      display: "block",
                      height: cq(1.3),
                      width: `${j === n - 1 ? 50 + r() * 20 : 80 + r() * 20}%`,
                      borderRadius: 99,
                      background: tinted ? "rgba(251,247,240,0.4)" : "rgba(30,37,41,0.12)",
                    }}
                  />
                ))}
              </div>
            );
          }
          case "bars": {
            const vals = [0.45, 0.7, 0.55, 0.9, 0.62, 0.78, 0.5, 0.86, 0.66, 0.95];
            return (
              <div key={key} style={{ ...pos(b), display: "flex", alignItems: "flex-end", gap: "3%", padding: "4% 3% 0", borderRadius: cq(2.4), background: "#fff", border: "1px solid rgba(30,37,41,0.1)" }}>
                {vals.map((v, j) => (
                  <span
                    key={j}
                    data-bar=""
                    style={{
                      flex: 1,
                      height: `${v * 88}%`,
                      borderRadius: "4px 4px 0 0",
                      background: j === 7 ? "var(--terracotta)" : "rgba(198,113,57,0.28)",
                      transformOrigin: "bottom",
                    }}
                  />
                ))}
              </div>
            );
          }
          case "line":
            return (
              <div key={key} style={{ ...pos(b), borderRadius: cq(2.4), background: "#fff", border: "1px solid rgba(30,37,41,0.1)", overflow: "hidden" }}>
                <svg viewBox="0 0 100 50" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
                  <defs>
                    <linearGradient id={`lg-${id}`} x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="#c67139" stopOpacity="0.35" />
                      <stop offset="1" stopColor="#c67139" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 40 C 12 36, 18 28, 28 30 S 44 18, 54 22 S 72 10, 82 12 S 94 6, 100 4 L100 50 L0 50Z" fill={`url(#lg-${id})`} />
                  <path d="M0 40 C 12 36, 18 28, 28 30 S 44 18, 54 22 S 72 10, 82 12 S 94 6, 100 4" fill="none" stroke="#c67139" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
            );
          case "donut":
            return (
              <div key={key} style={{ ...pos(b), display: "grid", placeItems: "center" }}>
                <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%" }}>
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(30,37,41,0.08)" strokeWidth="12" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#c67139" strokeWidth="12" strokeLinecap="round" strokeDasharray="251" strokeDashoffset="20" transform="rotate(-90 50 50)" />
                </svg>
                <span style={{ position: "absolute", fontSize: cq(b.w * 0.16), fontWeight: 700, letterSpacing: "-0.04em" }}>{b.label}</span>
              </div>
            );
          case "map":
            return (
              <div
                key={key}
                style={{
                  ...pos(b),
                  borderRadius: cq(3),
                  overflow: "hidden",
                  background: "#efe6d6",
                  backgroundImage:
                    "linear-gradient(rgba(30,37,41,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(30,37,41,0.06) 1px, transparent 1px)",
                  backgroundSize: "12% 14%",
                }}
              >
                <svg viewBox="0 0 100 60" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
                  <path d="M8 50 C 22 44, 20 24, 38 26 S 60 44, 72 30 S 86 12, 92 10" fill="none" stroke="#c67139" strokeWidth="2.4" strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />
                  <circle cx="8" cy="50" r="3.5" fill="#1e2529" />
                  <circle cx="92" cy="10" r="4" fill="#c67139" />
                </svg>
              </div>
            );
          case "code": {
            const widths = [38, 62, 54, 20, 70, 46, 58, 30, 66, 50, 24, 60, 42];
            const colors = ["#c67139", "#1e2529", "#7a8a5e", "#9e4f33"];
            return (
              <div key={key} style={{ ...pos(b), borderRadius: cq(2), background: "#fff", border: "1px solid rgba(30,37,41,0.1)", padding: "4% 4%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                {widths.map((w, j) => (
                  <span key={j} style={{ display: "flex", gap: "2%", paddingLeft: `${(j % 4 === 0 ? 0 : j % 3) * 5}%` }}>
                    <span style={{ height: cq(1.3), width: `${w * 0.35}%`, borderRadius: 99, background: colors[j % 4], opacity: 0.75 }} />
                    <span style={{ height: cq(1.3), width: `${w * 0.55}%`, borderRadius: 99, background: "rgba(30,37,41,0.14)" }} />
                  </span>
                ))}
              </div>
            );
          }
        }
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ hand-drawn sketch */

function roughRect(x: number, y: number, w: number, h: number, r: () => number, j: number) {
  const p = () => (r() - 0.5) * j;
  // Slight overshoot at the corners, like a pencil that does not stop exactly.
  return [
    `M${f(x + p())} ${f(y + p())}`,
    `L${f(x + w + p() + j * 0.4)} ${f(y + p())}`,
    `L${f(x + w + p())} ${f(y + h + p() + j * 0.4)}`,
    `L${f(x + p() - j * 0.3)} ${f(y + h + p())}`,
    `L${f(x + p())} ${f(y - j * 0.35)}`,
  ].join(" ");
}

function wavyLine(x: number, y: number, w: number, r: () => number, amp: number) {
  const segs = Math.max(3, Math.round(w / 8));
  let d = `M${f(x)} ${f(y)}`;
  for (let i = 1; i <= segs; i++) {
    const nx = x + (w * i) / segs;
    const cy = y + (r() - 0.5) * amp * 2;
    d += ` Q${f(nx - w / segs / 2)} ${f(cy)} ${f(nx)} ${f(y + (r() - 0.5) * amp)}`;
  }
  return d;
}

export function ScreenSketch({ id, showNotes = true }: { id: ScreenId; showNotes?: boolean }) {
  const layout = screens[id];
  const { W, H } = gridSize(layout.device);
  const r = rng(hash(id) ^ 0x9e3779b9);
  const j = layout.device === "phone" ? 1.6 : 1.1;
  const paths: { d: string; w?: number; o?: number }[] = [];
  const labels: { x: number; y: number; s: number; t: string }[] = [];

  for (const b of layout.blocks) {
    switch (b.k) {
      case "title":
        labels.push({ x: b.x, y: b.y + b.h * 0.8, s: b.h * 0.95, t: b.label ?? "" });
        paths.push({ d: wavyLine(b.x, b.y + b.h + 1.2, Math.min(b.w, (b.label?.length ?? 6) * b.h * 0.45), r, 0.5), o: 0.6 });
        break;
      case "text": {
        const n = b.lines ?? 3;
        for (let i = 0; i < n; i++) {
          const ly = n === 1 ? b.y + b.h / 2 : b.y + (b.h * i) / (n - 1);
          const lw = i === n - 1 && n > 1 ? b.w * 0.55 : b.w * (0.82 + r() * 0.18);
          paths.push({ d: wavyLine(b.x, ly, lw, r, 0.9) });
        }
        break;
      }
      case "img":
        paths.push({ d: roughRect(b.x, b.y, b.w, b.h, r, j) });
        paths.push({ d: `M${b.x + 2} ${b.y + 2} L${b.x + b.w - 2} ${b.y + b.h - 2} M${b.x + b.w - 2} ${b.y + 2} L${b.x + 2} ${b.y + b.h - 2}`, o: 0.45 });
        break;
      case "avatar":
      case "donut": {
        const cx = b.x + b.w / 2;
        const cy = b.y + b.h / 2;
        const rad = Math.min(b.w, b.h) / 2 - 1;
        const k = 0.5523 * rad;
        const q = () => (r() - 0.5) * j;
        paths.push({
          d: `M${f(cx)} ${f(cy - rad)} C${f(cx + k + q())} ${f(cy - rad)} ${f(cx + rad)} ${f(cy - k)} ${f(cx + rad + q())} ${f(cy)} C${f(cx + rad)} ${f(cy + k)} ${f(cx + k)} ${f(cy + rad + q())} ${f(cx)} ${f(cy + rad)} C${f(cx - k)} ${f(cy + rad)} ${f(cx - rad + q())} ${f(cy + k)} ${f(cx - rad)} ${f(cy)} C${f(cx - rad)} ${f(cy - k)} ${f(cx - k)} ${f(cy - rad - q())} ${f(cx + 1.5)} ${f(cy - rad - 0.6)}`,
        });
        if (b.k === "donut" && b.label) labels.push({ x: cx - b.w * 0.2, y: cy + b.w * 0.07, s: b.w * 0.2, t: b.label });
        break;
      }
      case "bars": {
        paths.push({ d: wavyLine(b.x, b.y + b.h, b.w, r, 0.4) });
        const n = 8;
        for (let i = 0; i < n; i++) {
          const bx = b.x + 4 + (i * (b.w - 8)) / n;
          const bh = b.h * (0.3 + r() * 0.6);
          paths.push({ d: roughRect(bx, b.y + b.h - bh, (b.w - 8) / n - 3, bh, r, j * 0.6) });
        }
        break;
      }
      case "line":
        paths.push({ d: roughRect(b.x, b.y, b.w, b.h, r, j) });
        paths.push({
          d: `M${b.x + 3} ${b.y + b.h * 0.8} C${b.x + b.w * 0.3} ${b.y + b.h * 0.6} ${b.x + b.w * 0.45} ${b.y + b.h * 0.65} ${b.x + b.w * 0.6} ${b.y + b.h * 0.4} S${b.x + b.w * 0.85} ${b.y + b.h * 0.25} ${b.x + b.w - 3} ${b.y + b.h * 0.15}`,
        });
        break;
      case "map":
        paths.push({ d: roughRect(b.x, b.y, b.w, b.h, r, j) });
        paths.push({
          d: `M${b.x + 6} ${b.y + b.h - 6} C${b.x + b.w * 0.25} ${b.y + b.h * 0.6} ${b.x + b.w * 0.35} ${b.y + b.h * 0.3} ${b.x + b.w * 0.5} ${b.y + b.h * 0.45} S${b.x + b.w * 0.8} ${b.y + b.h * 0.3} ${b.x + b.w - 6} ${b.y + 6}`,
          w: 1.8,
        });
        break;
      case "code": {
        paths.push({ d: roughRect(b.x, b.y, b.w, b.h, r, j) });
        for (let i = 0; i < 10; i++) {
          const indent = (i % 4 === 0 ? 0 : (i % 3) * 4) + 4;
          paths.push({ d: wavyLine(b.x + indent, b.y + 6 + i * 7.2, b.w * (0.3 + r() * 0.45), r, 0.6) });
        }
        break;
      }
      default:
        // bar, pill, input, card: a rough box, with a label if any.
        paths.push({ d: roughRect(b.x, b.y, b.w, b.h, r, j) });
        if (b.label && b.k !== "bar") {
          const s = layout.device === "phone" ? Math.min(b.h * 0.42, 4.4) : Math.min(b.h * 0.4, 3.4);
          labels.push({ x: b.x + (b.k === "pill" ? 3 : 2.6), y: b.y + (b.k === "card" ? s + 2 : b.h / 2 + s * 0.35), s, t: b.label });
        }
        if (b.k === "card" && b.lines) {
          for (let i = 0; i < b.lines; i++) {
            paths.push({ d: wavyLine(b.x + 3, b.y + 10 + i * 5, b.w * 0.7, r, 0.5), o: 0.6 });
          }
        }
    }
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true" fill="none">
      <g stroke="var(--sanguine)" strokeLinecap="round" strokeLinejoin="round">
        {paths.map((p, i) => (
          <path
            key={i}
            className="sk-path"
            d={p.d}
            pathLength={1}
            strokeWidth={p.w ?? 1.15}
            vectorEffect="non-scaling-stroke"
            opacity={p.o ?? 0.9}
          />
        ))}
      </g>
      <g fill="var(--sanguine)" style={{ fontFamily: "var(--font-instrument), Georgia, serif", fontStyle: "italic" }}>
        {labels.map((l, i) => (
          <text key={i} className="sk-label" x={l.x} y={l.y} fontSize={l.s}>
            {l.t}
          </text>
        ))}
      </g>
      {showNotes &&
        layout.notes?.map((n, i) => (
          <g key={`n${i}`} className="sk-note" fill="var(--terracotta)" stroke="var(--terracotta)">
            <text x={n.x} y={n.y} fontSize={layout.device === "phone" ? 5.2 : 4} stroke="none" style={{ fontFamily: "var(--font-instrument), Georgia, serif", fontStyle: "italic" }} textAnchor={n.dir === "left" ? "start" : "start"}>
              {n.text}
            </text>
          </g>
        ))}
    </svg>
  );
}
