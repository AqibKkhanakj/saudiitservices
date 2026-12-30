import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = createMetadata({
  title: "About",
  description:
    "Learn how Earthscapes IT Solutions approaches software development, IT consulting, and digital transformation for organisations locally and worldwide.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/" },
        ])}
      />
      <PageHero
        eyebrow="About"
        title="An IT services partner focused on useful systems, not inflated claims"
        description="Earthscapes IT Solutions is an IT company. We design and deliver software, systems, and consulting for organisations locally, across the region, and worldwide. Published information stays limited to what can be stated accurately."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About" },
        ]}
      />
      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-5 text-base leading-7 text-muted">
            <p>
              Organisations are investing in digital channels, operational
              systems, and data. The useful question is not whether to “go
              digital”, but which processes, customer journeys, and management
              decisions need better software. Our head office is in Riyadh, and
              our Eastern Province operations office is in Al Khobar.
            </p>
            <p>
              Our work covers web and mobile development, custom software, CRM
              and ERP-related delivery, automation, analytics, integration, and
              consulting. Engagements can start with a consultation, a quotation,
              or a short discovery exercise.
            </p>
            <p>
              Vision 2030 provides important national context for digital
              capability and service quality. We treat that context seriously
              and keep recommendations tied to the client’s own operating goals.
            </p>
            <p>
              For GPR, utility, geophysical, and land surveying, see our survey
              company,{" "}
              <a href="https://www.earthscapesurvey.com/" target="_blank" rel="noopener" className="font-semibold text-navy underline">
                Earthscapes Surveys
              </a>
              .
            </p>
          </div>
          <div className="grid gap-4">
            {[
              ["Clarity before build", "Requirements, scope, and success measures are agreed before delivery expands."],
              ["Fit to how organisations operate", "Solutions consider distributed teams, bilingual readiness, and commercial buying processes."],
              ["Direct communication", "Recommendations, scope, and commercial terms are written clearly before work starts."],
              ["Maintainable technology", "Architecture is chosen so the organisation can support and extend the system later."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-3xl border border-line bg-white p-5">
                <h2 className="font-semibold text-navy">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-sand/70 py-16">
        <Container>
          <SectionHeading
            title="Who this website is for"
            description="The primary audience is decision-makers in SMEs, startups, and enterprises who need a capable IT partner for software, systems, or transformation work locally, in the region, or internationally."
          />
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
