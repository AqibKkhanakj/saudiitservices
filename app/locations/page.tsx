import { gccMarkets, primaryLocations } from "@/data/locations";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = createMetadata({
  title: "IT Services Across Saudi Arabia | Riyadh, Jeddah, Dammam & KSA",
  description:
    "IT and software development support for organisations in Riyadh, Jeddah, Dammam, Al Khobar, Dhahran, Makkah, Madinah, Jubail, and across Saudi Arabia, with secondary GCC coverage.",
  path: "/locations/",
});

export default function LocationsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations/" },
        ])}
      />
      <PageHero
        eyebrow="Locations"
        title="Serving organisations across Saudi Arabia, with GCC reach"
        description="We support organisations in these markets through discovery, documented requirements, and arranged working sessions. Coverage describes where clients operate, not a claim of a local office in every city."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Locations" },
        ]}
      />
      <section className="py-16">
        <Container>
          <SectionHeading
            title="Primary Saudi locations"
            description="Commercial demand for software, integration, and consulting is concentrated in these cities, while many organisations also operate across more than one region."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {primaryLocations.map((location) => (
              <article key={location.name} className="rounded-3xl border border-line bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
                  {location.region}
                </p>
                <h2 className="mt-2 font-display text-2xl text-navy">{location.name}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{location.summary}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-sand/70 py-16">
        <Container>
          <SectionHeading
            title="Secondary GCC markets"
            description="Where a Saudi organisation also operates regionally, or where a GCC business needs similar software and consulting support, the same delivery approach can apply."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {gccMarkets.map((market) => (
              <article key={market.name} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="font-semibold text-navy">{market.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{market.note}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand title="Tell us where your teams and customers operate" />
    </>
  );
}
