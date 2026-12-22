import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { createMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/icons/ServiceIcon";
import { CtaBand } from "@/components/sections/CtaBand";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = createMetadata({
  title: "IT Company in Saudi Arabia | Software Development & IT Consulting",
  description:
    "Earthscape Digital is an IT company in Saudi Arabia providing software development, web and mobile apps, ERP, CRM, automation, analytics, and digital transformation consulting.",
  path: "/",
  keywords: [
    "IT company in Saudi Arabia",
    "software development company in Saudi Arabia",
    "IT consulting company in Saudi Arabia",
  ],
});

const outcomes = [
  "Clear commercial websites and enquiry journeys",
  "Custom software aligned to real operating processes",
  "Connected CRM, ERP, and reporting systems",
  "Practical digital transformation roadmaps",
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pattern-grid absolute inset-0 opacity-70" />
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <Container className="relative grid gap-12 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div className="reveal">
            <Breadcrumbs items={[{ name: "Home" }]} light />
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Saudi-registered IT company
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">
              Software development and IT services
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-sand/80">
              Earthscape Digital helps SMEs, startups, and enterprises design,
              build, and improve the systems behind growth: websites, mobile
              apps, custom software, ERP, CRM, automation, data platforms, and
              IT consulting. We serve organisations in Saudi Arabia, across the
              region, and worldwide.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/quote/">Request a quotation</Button>
              <Button href="/services/" variant="secondary">
                Explore services
              </Button>
            </div>
          </div>
          <div className="reveal rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <p className="text-sm font-semibold text-gold">What organisations ask us to improve</p>
            <ul className="mt-5 space-y-4">
              {outcomes.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-sand/85">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-6 text-sand/70">
              Engagements start with a consultation. Scope, timeline, and
              commercial terms are confirmed in writing before delivery begins.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="IT services built around commercial outcomes"
            description="Each service has a dedicated page covering capabilities, process, technologies, and practical business use cases."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}/`}
                className="group rounded-3xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-gold/50 hover:shadow-md"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sand text-navy">
                  <ServiceIcon name={service.icon} />
                </span>
                <h2 className="mt-5 font-display text-2xl text-navy">{service.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{service.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                  View service
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand/70 py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Where we work"
            title="A Saudi-registered IT company with regional focus and worldwide reach"
            description="We are registered in Saudi Arabia and focused on the region. As an IT company, we also deliver software and consulting for clients in the Kingdom and internationally."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Saudi-registered", "A company registered in Saudi Arabia, delivering IT and software services from the Kingdom."],
              ["Regional focus", "Our primary commercial focus is Saudi Arabia and the wider region."],
              ["In-country delivery", "We support organisations operating in Saudi Arabia with software, systems, and consulting."],
              ["Worldwide services", "The same delivery approach is available to clients outside the Kingdom."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="Industries"
            title="Industry context for SMEs, startups, and enterprises"
            description="Retail, logistics, healthcare, hospitality, manufacturing, and professional services each have distinct operating pressures. The website treats those differences seriously."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}/`}
                className="rounded-3xl border border-line bg-white p-6 transition hover:border-gold/50"
              >
                <h3 className="font-display text-2xl text-navy">{industry.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{industry.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy py-20 text-white">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            light
            eyebrow="How we work"
            title="A delivery path that stays close to the business problem"
            description="Whether the request is a website, a mobile app, or a wider transformation programme, the work starts with the operating need."
          />
          <ol className="grid gap-4 sm:grid-cols-2">
            {[
              ["01", "Discover", "Clarify users, processes, constraints, and the commercial result required."],
              ["02", "Define", "Agree scope, architecture, content, integrations, and success measures."],
              ["03", "Deliver", "Build in reviewable increments with testing across devices and workflows."],
              ["04", "Improve", "Support launch, adoption, and the next set of priorities."],
            ].map(([step, title, text]) => (
              <li key={step} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-gold">{step}</p>
                <h3 className="mt-2 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-sand/75">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
