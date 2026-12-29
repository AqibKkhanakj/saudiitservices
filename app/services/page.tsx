import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { breadcrumbJsonLd, createMetadata, itemListJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { ServiceIcon } from "@/components/icons/ServiceIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = createMetadata({
  title: "IT Services in Saudi Arabia | Software, ERP & CRM",
  description:
    "Explore IT services in Saudi Arabia: web and mobile development, custom software, ERP, CRM, automation, business intelligence, and digital transformation consulting.",
  path: "/services/",
  keywords: [
    "IT services",
    "software services company",
    "IT solutions",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
          ]),
          itemListJsonLd(
            "IT services",
            services.map((service) => ({
              name: service.title,
              path: `/services/${service.slug}/`,
            })),
          ),
        ]}
      />
      <PageHero
        eyebrow="Services"
        title="Software development and IT consulting"
        description="We deliver software development and IT consulting locally, across the region, and worldwide: web and mobile apps, custom software, ERP, CRM, automation, data analytics, and digital transformation."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Services" },
        ]}
      />
      <section className="py-16">
        <Container className="grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}/`}
              className="group rounded-3xl border border-line bg-white p-6 transition hover:border-gold/50"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sand text-navy">
                <ServiceIcon name={service.icon} />
              </span>
              <h2 className="mt-5 font-display text-2xl text-navy">{service.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{service.summary}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                Read the service page
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
