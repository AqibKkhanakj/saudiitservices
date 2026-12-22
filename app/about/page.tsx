import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = createMetadata({
  title: "About Saudi IT Services | Software and IT Consulting in KSA",
  description:
    "Learn how Saudi IT Services approaches software development, IT consulting, and digital transformation for organisations in Saudi Arabia and the GCC.",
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
        description="Saudi IT Services designs and delivers software, systems, and consulting for organisations in Saudi Arabia and the wider GCC. Published information stays limited to what can be stated accurately."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About" },
        ]}
      />
      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-5 text-base leading-7 text-muted">
            <p>
              Organisations in Saudi Arabia are investing in digital channels,
              operational systems, and data. The useful question is not whether
              to “go digital”, but which processes, customer journeys, and
              management decisions need better software.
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
          </div>
          <div className="grid gap-4">
            {[
              ["Clarity before build", "Requirements, scope, and success measures are agreed before delivery expands."],
              ["Fit to Saudi operations", "Solutions consider multi-city teams, bilingual readiness, and commercial buying processes."],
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
            description="The primary audience is decision-makers in Saudi SMEs, startups, and enterprises who need a capable IT partner for software, systems, or transformation work."
          />
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
