import Link from "next/link";
import { nav, site } from "@/lib/site";
import { services } from "@/content/services";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ReadingPrefs } from "./ReadingPrefs";
import { SiteStats } from "./SiteStats";
import { BigWord } from "./BigWord";

async function year() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const y = await year();
  const socials = site.socials.filter((s) => s.href);
  return (
    <footer className="night relative overflow-hidden pt-24" data-theme="night">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-line pb-10 md:flex-row md:items-center">
          <p className="flex items-center gap-3 text-lg">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sage" />
            </span>
            Open to new projects. We reply within a day.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" variant="ember">
              Start a project
            </Button>
            <Button href={`mailto:${site.email}`} variant="light" arrow={false}>
              {site.email}
            </Button>
          </div>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo className="mb-6 h-10 text-paper" />
            <p className="text-paper/70">{site.description}</p>
          </div>
          <FooterCol title="Studio" links={[...nav.map((n) => ({ label: n.label, href: n.href })), { label: "Contact", href: "/contact" }]} />
          <FooterCol title="Services" links={services.map((s) => ({ label: s.title, href: `/services/${s.slug}` }))} />
          <div>
            <p className="mono mb-5 text-ember">Contact</p>
            <ul className="space-y-2 text-paper/80">
              <li>
                <a className="link-draw" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              <li>
                <a className="link-draw" href={site.phoneHref}>
                  {site.phone}
                </a>
              </li>
              <li>{site.country}</li>
              {socials.map((s) => (
                <li key={s.label}>
                  <a className="link-draw" href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-line py-10">
          <p className="mono mb-4 text-ember">This site, built by us · measured on your visit</p>
          <SiteStats />
        </div>
      </div>

      <BigWord />

      <div className="wrap flex flex-col gap-4 border-t border-line py-6 text-sm text-paper/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {y} {site.name}. {site.signoff}
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <ReadingPrefs />
          <Link className="link-draw" href="/privacy">
            Privacy
          </Link>
          <Link className="link-draw" href="/terms">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}

/** Case study, service and article pages: their links prefetch the page content too. */
function isDetailPage(href: string) {
  return /^\/(work|services|insights)\/./.test(href);
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="mono mb-5 text-ember">{title}</p>
      <ul className="space-y-2 text-paper/80">
        {links.map((l) => (
          <li key={l.href}>
            <Link className="link-draw" href={l.href} prefetch={isDetailPage(l.href) || undefined}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
