import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = createMetadata({
  title: "Contact Earthscape Digital | Consultation and Project Enquiries",
  description:
    "Contact Earthscape Digital for consultations, software project enquiries, and IT discussions. Office in Al Khobar, Saudi Arabia.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ])}
      />
      <PageHero
        eyebrow="Contact"
        title="Request a consultation"
        description="Use the form to describe the business need. We reply using the contact details you provide. Enquiries can cover websites, software, systems, and consulting."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Contact" },
        ]}
      />
      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-5 text-sm leading-6 text-muted">
            <p>
              Email:{" "}
              <a className="font-semibold text-navy" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </p>
            <p>
              Office:{" "}
              <span className="font-semibold text-navy">{siteConfig.office.label}</span>
            </p>
            <p>
              Typical enquiries include new websites, mobile apps, custom
              software, CRM or ERP work, automation, reporting, and digital
              transformation planning.
            </p>
            <p>
              If you already know the scope well enough for pricing, you can
              also use the quotation form.
            </p>
          </div>
          <ContactForm intent="consultation" />
        </Container>
      </section>
    </>
  );
}
