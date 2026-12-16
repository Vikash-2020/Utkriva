import { PageTransition } from "@/components/layout/PageTransition";
import { Suspense } from "react";
import { ContactForm, ContactFormWithParams } from "@/components/sections/ContactForm";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ChapterLabel } from "@/components/ui/Chapter";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Start a project",
  description: "Tell us what you want built: an app, a website, custom software or an AI feature. We reply within a day with honest next steps.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="pb-28 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
        <div className="wrap grid gap-16 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
            <ChapterLabel>Start a project</ChapterLabel>
            <SplitReveal as="h1" trigger="none" delay={0.1} className="display h-lg mt-6">
              Tell us what you want <span className="em">built.</span>
            </SplitReveal>
            <p className="lede mt-8">
              If we are not the right team for it, we will say so and point you somewhere better. We reply within a day.
            </p>
            <dl className="mt-12 space-y-6 border-t border-line pt-8">
              <div>
                <dt className="mono text-sanguine">Email</dt>
                <dd className="mt-1 text-xl font-semibold">
                  <a className="link-draw" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="mono text-sanguine">Phone</dt>
                <dd className="mt-1 text-xl font-semibold">
                  <a className="link-draw" href={site.phoneHref}>
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="mono text-sanguine">What happens next</dt>
                <dd className="mt-2 text-ink-soft">
                  A short call about the problem, then a sketch of the smallest version worth building and a fixed quote. No obligation.
                </dd>
              </div>
            </dl>
          </div>
          <div className="rounded-[var(--radius)] bg-ivory p-7 md:p-12">
            <Suspense fallback={<ContactForm />}>
              <ContactFormWithParams />
            </Suspense>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
