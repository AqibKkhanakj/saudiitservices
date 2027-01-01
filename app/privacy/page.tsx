import { AnalyticsChoice } from "@/components/layout/AnalyticsChoice";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for the Earthscapes IT Solutions website and enquiry forms.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        description="This policy explains how enquiry information submitted through this website is handled."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Privacy policy" },
        ]}
      />
      <section className="py-16">
        <Container className="max-w-3xl space-y-5 text-sm leading-7 text-muted">
          <p>This policy explains what personal data this website collects, why, and what you can ask us to do with it.</p>
          <h2 className="pt-4 font-display text-2xl text-navy">What we collect</h2>
          <p>When you send a consultation or quotation form, we collect what you type: name, company, email, phone, city, the service you choose, and your project details. Only your name, email, phone number, and message are required. Please do not include sensitive information such as health or ID details.</p>
          <h2 className="pt-4 font-display text-2xl text-navy">Why we use it</h2>
          <p>We use these details to reply to you and to prepare a proposal or quotation that you asked for. We do not use them to send marketing messages, and we do not sell them.</p>
          <h2 className="pt-4 font-display text-2xl text-navy">Services we rely on</h2>
          <ul className="list-disc space-y-2 ps-5">
            <li>Web3Forms delivers the form to our email.</li>
            <li>Cloudflare hosts this website and gives us visit statistics. The website itself sets no cookies before you make a choice about analytics.</li>
            <li>Google Analytics runs only if you press Accept. It then uses cookies to count visits, pages viewed, enquiries sent, and presses on the WhatsApp, phone, and email buttons. <AnalyticsChoice label="Change your analytics choice" /></li>
            <li>The contact page shows Google Maps. Google receives technical data, such as your IP address, when the map loads and may set its own cookies.</li>
            <li>WhatsApp is used only if you choose a WhatsApp button.</li>
          </ul>
          <p>These providers have their own terms, and they may process data outside Saudi Arabia.</p>
          <h2 className="pt-4 font-display text-2xl text-navy">How long we keep it</h2>
          <p>If an enquiry does not lead to work, we delete it within 12 months. If it does, we keep the records for as long as the work and our legal duties require.</p>
          <h2 className="pt-4 font-display text-2xl text-navy">Your rights</h2>
          <p>You can ask to be informed about your data, to see it, to get a copy, to correct it, or to have it destroyed. Where we rely on your consent, you can withdraw it. We reply within 30 days. If a request needs more time, we will tell you why, and take no more than 30 extra days.</p>
          <p>You can also complain to the Saudi Data and AI Authority (SDAIA).</p>
          <h2 className="pt-4 font-display text-2xl text-navy">Contact</h2>
          <p>Earthscapes IT Solutions, Riyadh, Saudi Arabia. For any privacy request, email <a className="font-semibold text-navy" href={`mailto:${siteConfig.email}`}><bdi>{siteConfig.email}</bdi></a>.</p>
          <p>Last updated: 2 January 2027.</p>
        </Container>
      </section>
    </>
  );
}
