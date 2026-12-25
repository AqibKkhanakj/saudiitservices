import Link from "next/link";
import { industries } from "@/data/industries";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = createMetadata({
  title: "Industry IT Solutions",
  description:
    "IT and software solutions for retail, logistics, healthcare, hospitality, manufacturing, construction, education, energy, finance, e-commerce, and other industries.",
  path: "/industries/",
  keywords: [
    "industry IT solutions",
    "software by industry",
    "IT solutions by industry",
  ],
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries/" },
        ])}
      />
      <PageHero
        eyebrow="Industries"
        title="IT solutions shaped by the way each industry operates"
        description="SMEs, startups, and enterprises share some needs, but retail, logistics, healthcare, hospitality, manufacturing, construction, education, energy services, finance, e-commerce, food and beverage, automotive, and professional services each have distinct workflows."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Industries" },
        ]}
      />
      <section className="py-16">
        <Container className="grid gap-5 md:grid-cols-2">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}/`}
              className="rounded-3xl border border-line bg-white p-6 transition hover:border-gold/50"
            >
              <h2 className="font-display text-2xl text-navy">{industry.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{industry.summary}</p>
            </Link>
          ))}
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
