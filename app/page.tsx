import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { createMetadata, faqJsonLd, itemListJsonLd } from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/icons/ServiceIcon";
import { GuideLinks } from "@/components/blog/GuideLinks";
import { CtaBand } from "@/components/sections/CtaBand";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site";
import { homeFaqs } from "@/data/home-faqs";
import { WorkSection } from "@/components/work/WorkCard";
import { FaqList } from "@/components/sections/FaqList";

export const metadata = createMetadata({
  title: "IT Company in Saudi Arabia | Software Development",
  description:
    "IT company serving Riyadh, Jeddah, Dammam, Al Khobar, and all of Saudi Arabia. Websites, mobile apps, custom software, ERP, CRM, Power BI, and IT consulting.",
  path: "/",
  keywords: [
    "IT company in Saudi Arabia",
    "software development company",
    "IT consulting company",
    "IT services company",
    "digital transformation company",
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
      <JsonLd
        data={[
          faqJsonLd(homeFaqs),
          itemListJsonLd(
            "IT services",
            services.map((service) => ({
              name: service.title,
              path: `/services/${service.slug}/`,
            })),
          ),
        ]}
      />
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pattern-grid absolute inset-0 opacity-70" />
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <Container className="relative grid items-center gap-12 pt-6 pb-16 lg:grid-cols-2 lg:pt-8 lg:pb-20">
          <div className="reveal">
            <Breadcrumbs items={[{ name: "Home" }]} light />
            <p className="mt-6 text-xs font-semibold tracking-wide text-gold">
              IT Company in the Kingdom of Saudi Arabia
            </p>
            <h1 className="mt-5 text-balance font-display text-4xl leading-tight sm:text-5xl">
              Software Development and IT Services in Saudi Arabia
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-sand/80">
              Earthscapes IT Solutions helps SMEs, startups, and enterprises design,
              build, and improve the systems behind growth: websites, mobile
              apps, custom software, ERP, CRM, automation, data platforms, and
              IT consulting. We work with organisations locally, across the
              region, and worldwide.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/quote/">Request a quotation</Button>
              <Button href="/services/" variant="secondary">
                Explore services
              </Button>
            </div>
          </div>
          <div className="reveal rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
            <p className="text-xl font-semibold text-gold">What organisations ask us to improve</p>
            <ul className="mt-6 space-y-5">
              {outcomes.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-7 text-sand/85">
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
            title="IT services, explained in full"
            description="Each service page covers the stack, tools, delivery process, outputs, business benefits, industry use, and worked examples so buyers can evaluate the work before a consultation."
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

      <WorkSection lang="en" />

      <section className="py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Where we work"
            title="IT services across Saudi Arabia"
            description="We are a Saudi-registered IT company with offices in Riyadh and Al Khobar. From these offices we serve businesses in all major Saudi cities, and we also deliver software and consulting internationally."
          />
          <div className="lg:col-start-1">
            <h3 className="font-semibold text-navy">Cities we serve</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {siteConfig.cities.map((city) => (
                <li key={city.en} className="rounded-full border border-line bg-white px-4 py-2 text-sm text-navy">
                  {city.en}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            {[
              ["Saudi-registered", "A company registered in Saudi Arabia, with a head office in Riyadh and an operations office in Al Khobar."],
              ["Regional focus", "Our primary commercial focus is the local market and the wider region."],
              ["In-country delivery", "We support organisations with software, systems, and consulting from our Riyadh and Al Khobar offices."],
              ["Worldwide services", "The same delivery approach is available to clients outside the region."],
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
            title="IT solutions for major industries"
            description="Retail, logistics, healthcare, hospitality, manufacturing, construction, education, energy services, finance, e-commerce, food and beverage, automotive, and professional services each have distinct operating pressures."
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

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title="IT services questions"
            description="Clear answers on scope, market coverage, and how an engagement starts."
          />
          <FaqList faqs={homeFaqs} />
        </Container>
      </section>

      <GuideLinks lang="en" title="Guides for Saudi businesses" />
      <CtaBand />
    </>
  );
}
