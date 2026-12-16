import { Button } from "@/components/ui/Button";
import { SketchToUI } from "@/components/mock/SketchToUI";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] items-center pt-[var(--header-h)]">
      <div className="wrap grid items-center gap-16 py-20 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="mono text-sanguine">404 · Page not found</p>
          <h1 className="display h-lg mt-6 max-w-[12ch]">
            This page is still a <span className="em">sketch.</span>
          </h1>
          <p className="lede mt-8">Whatever was here has moved, or was never built. The rest of the site is finished, though.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/">Back to home</Button>
            <Button href="/work" variant="ghost">
              See the work
            </Button>
          </div>
        </div>
        <div className="mx-auto w-[60%] max-w-[260px] -rotate-3">
          <SketchToUI id="wayfinder" device="phone" start="top 95%" />
        </div>
      </div>
    </section>
  );
}
