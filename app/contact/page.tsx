import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = createMetadata({
  title: "Contact Earthscape Saudia IT Solutions | Consultation and Project Enquiries",
  description:
    "Contact Earthscape Saudia IT Solutions for consultations, software project enquiries, and IT discussions. Head office in Riyadh and operations office in Al Khobar, Saudi Arabia.",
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
        <Container className="max-w-3xl">
          <ContactForm intent="consultation" />
        </Container>
      </section>
    </>
  );
}
