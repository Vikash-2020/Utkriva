import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "./Arrow";
import { Magnetic } from "./Magnetic";

type Variant = "primary" | "ghost" | "ember" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-paper",
  ghost: "border border-current text-current",
  ember: "bg-terracotta text-ivory",
  light: "bg-paper text-ink",
};

const sweep: Record<Variant, string> = {
  primary: "bg-terracotta",
  ghost: "bg-ink",
  ember: "bg-ember",
  light: "bg-ember",
};

/** Pill button with a fill that sweeps up on hover. */
export function Button({
  href,
  children,
  variant = "primary",
  external,
  className = "",
  arrow = true,
  cursor,
  prefetch,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  arrow?: boolean;
  cursor?: string;
  /** Pass true for links into case studies, services or articles, so their content is ready before the click. */
  prefetch?: boolean;
}) {
  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-[101%] rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 ${sweep[variant]}`}
      />
      <span className={`relative z-10 flex items-center gap-2.5 transition-colors duration-300 ${variant === "ghost" ? "group-hover:text-paper" : variant === "ember" || variant === "light" ? "group-hover:text-ink" : ""}`}>
        {children}
        {arrow && <Arrow dir={external ? "up-right" : "right"} className="transition-transform duration-500 group-hover:translate-x-1" />}
      </span>
    </>
  );
  const cls = `group relative inline-flex items-center overflow-hidden rounded-full px-6 py-3.5 text-[0.95rem] font-semibold ${styles[variant]} ${className}`;
  return (
    <Magnetic>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls} data-cursor={cursor}>
          {inner}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <Link href={href} prefetch={prefetch} className={cls} data-cursor={cursor}>
          {inner}
        </Link>
      )}
    </Magnetic>
  );
}
