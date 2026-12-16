import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { JsonLd, organizationLd } from "@/lib/seo";
import { Header, HeaderWithPath } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { Cursor } from "@/components/layout/Cursor";
import { RouteScrollReset, SmoothScroll } from "@/components/motion/SmoothScroll";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: Android apps, websites, custom software & AI for startups`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: `${site.name}: ${site.tagline}`, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f4ede1",
  colorScheme: "light",
};

/* Runs before first paint: applies saved reading preferences, gates intro
   animations and skips the preloader on repeat visits in this session. */
const bootScript = `(function(){try{var d=document.documentElement;var p=JSON.parse(localStorage.getItem('utk-prefs')||'{}');if(p.motion==='off')d.dataset.motion='off';if(p.text==='large')d.dataset.text='large';var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var still=p.motion==='off'||rm;if(!still)d.classList.add('motion-ready');if(still||sessionStorage.getItem('utk-seen'))d.classList.add('preloaded');}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${instrument.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <JsonLd data={organizationLd} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Preloader />
        <Suspense fallback={<Header pathname={null} />}>
          <HeaderWithPath />
        </Suspense>
        <main id="main">{children}</main>
        <Footer />
        <div className="grain" aria-hidden="true" />
        <Cursor />
        <SmoothScroll />
        <Suspense fallback={null}>
          <RouteScrollReset />
        </Suspense>
      </body>
    </html>
  );
}
