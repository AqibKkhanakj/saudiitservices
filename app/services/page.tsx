import { AlsoSearched } from "@/components/ui/AlsoSearched";
import { FillerCards } from "@/components/ui/FillerCards";
import { PhotoCard } from "@/components/ui/PhotoCard";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { breadcrumbJsonLd, createMetadata, itemListJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = createMetadata({
  title: "IT Services in Riyadh & Saudi Arabia | ERP, CRM, Apps",
  description:
    "Explore IT services in Saudi Arabia: web and mobile development, custom software, ERP, CRM, automation, business intelligence, and digital transformation consulting.",
  path: "/services/",
  keywords: [
    "IT services",
    "software services company",
    "IT solutions",
    "SEO services",
    "ecommerce development",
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
      <PageHero photo="custom-software-development"
        eyebrow="Services"
        title="Software development and IT consulting"
        description="We deliver software development and IT consulting locally, across the region, and worldwide: web and mobile apps, custom software, ERP, CRM, automation, data analytics, SEO, e-commerce, and digital transformation."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Services" },
        ]}
      />
      <section className="py-16">
        <Container className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <PhotoCard key={service.slug} slug={service.slug} href={`/services/${service.slug}/`}>
              <h2 className="font-display text-2xl text-white">{service.title}</h2>
              <p className="mt-3 text-sm leading-6 text-white/85">{service.summary}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                Read the service page
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </PhotoCard>
          ))}
          <FillerCards count={services.length} />
        </Container>
      </section>
      <AlsoSearched path="/services/" lang="en" />
      <CtaBand />
    </>
  );
}
