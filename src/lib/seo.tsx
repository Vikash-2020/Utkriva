import type { Metadata } from "next";
import { site } from "./site";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path, siteName: site.name, type: "website", locale: "en_IN" },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  email: site.email,
  telephone: site.phone,
  slogan: site.signoff,
  description: site.description,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  knowsAbout: [
    "Android app development",
    "Website development",
    "Custom web applications",
    "AI agents",
    "Retrieval-augmented generation",
    "Dashboards",
    "LLM datasets",
  ],
};

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
