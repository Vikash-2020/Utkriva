import { LegalPage } from "@/components/sections/LegalPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Privacy notice", description: "How Utkriva handles the personal data you share with us.", path: "/privacy" });

/* TODO(client): have this notice reviewed before launch, and update it if analytics are added. */
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy notice" updated="15 December 2026">
      <p>
        This notice explains what personal data {site.name} collects through this website, why, and what you can ask us to do with it. We keep it short because we collect very little.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>The project brief form.</strong> Your name, email, and anything else you choose to share (company, phone, budget, timeline and your message).
        </li>
        <li>
          <strong>Emails and calls.</strong> Whatever you send us when you contact us directly.
        </li>
        <li>
          <strong>Reading preferences.</strong> If you switch off animations or enlarge text, that choice is stored in your own browser (local storage). It never reaches us.
        </li>
      </ul>
      <h2>What we do not do</h2>
      <p>We do not use advertising cookies, we do not sell personal data, and we do not add you to a mailing list.</p>
      <h2>Why we use it</h2>
      <p>Only to reply to your enquiry and, if we work together, to run the project. Brief emails are delivered through an email provider acting on our behalf.</p>
      <h2>How long we keep it</h2>
      <p>Enquiries that do not become projects are deleted within 12 months. Project correspondence is kept for as long as the law requires.</p>
      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete the personal data we hold about you at any time. Write to <a href={`mailto:${site.email}`}>{site.email}</a> and we will respond within 30 days.
      </p>
    </LegalPage>
  );
}
