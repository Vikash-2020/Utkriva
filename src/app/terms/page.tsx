import { LegalPage } from "@/components/sections/LegalPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Terms of use", description: "Terms for using the Utkriva website.", path: "/terms" });

/* TODO(client): have these terms reviewed before launch. Project work is governed by separate agreements. */
export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" updated="15 December 2026">
      <p>These terms cover your use of this website. Any project we do together is governed by its own written agreement.</p>
      <h2>Content</h2>
      <p>
        The text, design and code of this site belong to {site.name} unless stated otherwise. Product names and trademarks of clients and partners belong to their owners and are used only to describe our work.
      </p>
      <h2>Accuracy</h2>
      <p>We keep the information here accurate and up to date, but it is provided for general information. Package descriptions are indicative; every quote is confirmed in writing.</p>
      <h2>External links</h2>
      <p>Links to other sites, such as app stores and research publishers, are provided for convenience. We are not responsible for their content.</p>
      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
