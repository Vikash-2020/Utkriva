"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { gsap } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";
import { getLenis } from "@/components/motion/SmoothScroll";
import { Logo } from "@/components/ui/Logo";
import { Magnetic } from "@/components/ui/Magnetic";

export function HeaderWithPath() {
  const pathname = usePathname();
  return <Header pathname={pathname} />;
}

export function Header({ pathname }: { pathname: string | null }) {
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [night, setNight] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // After navigating: close the menu and reset the night state (adjusted during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setNight(false);
  }

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let last = window.scrollY;
    let hidden = false;
    gsap.set(el, { yPercent: 0 });
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const goingDown = y > last && y > 160;
      if (goingDown !== hidden && !open) {
        hidden = goingDown;
        gsap.to(el, { yPercent: hidden ? -110 : 0, duration: motionAllowed() ? 0.6 : 0, ease: "expo.out" });
      }
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open, pathname]);

  // Switch to light text while a night chapter sits under the header.
  useEffect(() => {
    const sections = document.querySelectorAll("[data-theme='night']");
    if (!sections.length) return;
    const active = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? active.add(e.target) : active.delete(e.target)));
        setNight(active.size > 0);
      },
      { rootMargin: "0px 0px -92% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  // Menu open/close animation and scroll lock.
  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    const lenis = getLenis();
    const items = el.querySelectorAll("[data-menu-item]");
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      gsap.set(el, { display: "flex" });
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "expo.inOut" });
      gsap.fromTo(items, { yPercent: 120 }, { yPercent: 0, duration: 0.9, stagger: 0.05, delay: 0.25, ease: "expo.out" });
      el.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    } else {
      lenis?.start();
      document.body.style.overflow = "";
      gsap.to(el, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.6,
        ease: "expo.inOut",
        onComplete: () => {
          gsap.set(el, { display: "none" });
        },
      });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => !!pathname && (pathname === href || pathname.startsWith(href + "/"));
  const light = night && !open;

  return (
    <>
      <header
        ref={bar}
        className={`fixed inset-x-0 top-0 z-[100] transition-colors duration-500 ${light ? "text-paper" : "text-ink"}`}
      >
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${scrolled && !open ? "opacity-100" : "opacity-0"} ${light ? "bg-night/70" : "bg-paper/75"} backdrop-blur-md`}
        />
        <nav aria-label="Primary" className="wrap relative flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" aria-label={`${site.name}, home`} className="relative z-10">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`link-draw text-[0.95rem] font-medium ${isActive(item.href) ? "!bg-[length:100%_1.5px] text-current" : "opacity-80 hover:opacity-100"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="relative z-10 flex items-center gap-3">
            <div className="hidden sm:block">
            <Magnetic>
              <Link
                href="/contact"
                className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-[0.9rem] font-semibold ${light ? "bg-paper text-ink" : "bg-ink text-paper"}`}
              >
                <span aria-hidden="true" className="absolute inset-0 translate-y-full rounded-full bg-terracotta transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0" />
                <span className="relative">Start a project</span>
              </Link>
            </Magnetic>
            </div>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-current lg:hidden"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        ref={menu}
        id="site-menu"
        className="fixed inset-0 z-[99] hidden flex-col justify-between bg-paper px-[var(--gutter)] pb-10 pt-28 lg:!hidden"
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="flex flex-col gap-1">
          {[{ label: "Home", href: "/" }, ...nav, { label: "Contact", href: "/contact" }].map((item, i) => (
            <li key={item.href} className="overflow-hidden">
              <Link
                data-menu-item
                href={item.href}
                className="flex items-baseline gap-4 py-1 text-[clamp(2.4rem,10vw,4rem)] font-semibold leading-none tracking-[-0.04em]"
              >
                <span className="mono text-sanguine">{String(i).padStart(2, "0")}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-1 text-ink-soft">
          <a href={`mailto:${site.email}`} className="text-lg text-ink">
            {site.email}
          </a>
          <a href={site.phoneHref}>{site.phone}</a>
        </div>
      </div>
    </>
  );
}
