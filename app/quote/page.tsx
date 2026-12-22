import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = createMetadata({
  title: "Request a Quotation | Software and IT Services in Saudi Arabia",
  description:
    "Request a quotation for web development, mobile apps, custom software, ERP, CRM, automation, or IT consulting in Saudi Arabia.",
  path: "/quote/",
});

export default function QuotePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Request a quotation", path: "/quote/" },
        ])}
      />
      <PageHero
        eyebrow="Quotation"
        title="Request a quotation for your project"
        description="Share the service you need, the cities or teams involved, and any systems already in use. A useful quotation depends on a clear problem statement."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Request a quotation" },
        ]}
      />
      <section className="py-16">
        <Container className="max-w-3xl">
          <ContactForm intent="quotation" />
        </Container>
      </section>
    </>
  );
}
