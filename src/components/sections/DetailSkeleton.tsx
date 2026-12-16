import Link from "next/link";

/**
 * Placeholder for a detail page (case study, service, article) while its slug-specific
 * content streams in. It keeps the real page's top spacing and a full screen of height,
 * so nothing below jumps when the content arrives. Pre-built pages and links that
 * prefetch their content never show it.
 */
export function DetailSkeleton({ back }: { back?: { href: string; label: string } }) {
  return (
    <section aria-busy="true" aria-label="Loading" className="min-h-[100svh] pb-16 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
      <div className="wrap">
        {back ? (
          <Link href={back.href} className="mono link-draw text-sanguine">
            {back.label}
          </Link>
        ) : (
          <div className="h-4 w-48 rounded-full bg-paper-deep" />
        )}
        <div className="mt-10 h-4 w-40 rounded-full bg-paper-deep motion-safe:animate-pulse" />
        <div className="mt-6 h-[clamp(3rem,8vw,9rem)] w-[min(85%,52rem)] rounded-[var(--radius)] bg-paper-deep motion-safe:animate-pulse" />
        <div className="mt-10 h-px w-full bg-line" />
        <div className="mt-10 space-y-3">
          <div className="h-4 w-[min(90%,36rem)] rounded-full bg-paper-deep motion-safe:animate-pulse" />
          <div className="h-4 w-[min(70%,28rem)] rounded-full bg-paper-deep motion-safe:animate-pulse" />
        </div>
      </div>
    </section>
  );
}
