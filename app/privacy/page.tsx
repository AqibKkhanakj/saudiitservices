import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for the Earthscape IT Solutions website and enquiry forms.",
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
          <p>
            When you submit a consultation or quotation form, we collect the
            details you provide, such as name, company, email, phone, city, and
            project information. That information is used to respond to your
            enquiry.
          </p>
          <p>
            The forms open WhatsApp with what you typed. It reaches us only after
            you press send there, and the message is subject to WhatsApp&apos;s
            terms. The website does not store it.
          </p>
          <p>
            We do not sell enquiry information. We retain correspondence for as
            long as needed to manage the discussion and any resulting work.
          </p>
          <p>
            For privacy questions, contact{" "}
            <a className="font-semibold text-navy" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            .
          </p>
        </Container>
      </section>
    </>
  );
}
