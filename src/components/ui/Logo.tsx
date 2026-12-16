import { LETTERS_PATH, MARK_PATH, MARK_VIEWBOX, WORDMARK_VIEWBOX } from "@/lib/brand";

type Props = { className?: string; title?: string };

function a11y(title?: string) {
  return title ? ({ role: "img", "aria-label": title } as const) : ({ "aria-hidden": true } as const);
}

/* The U and riser are drawn as one path, so no hairline shows where they meet. */

/** The riser U on its own, always terracotta. Size it by height. */
export function LogoMark({ className = "", title }: Props) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} {...a11y(title)}>
      <path d={MARK_PATH} fill="var(--terracotta)" />
    </svg>
  );
}

/** The full wordmark. "tkriva" takes the current text colour, so it works on paper and night. */
export function Logo({ className = "h-[1.9rem]", title }: Props) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={`w-auto ${className}`} {...a11y(title)}>
      <path d={MARK_PATH} fill="var(--terracotta)" />
      <path d={LETTERS_PATH} fill="currentColor" />
    </svg>
  );
}
