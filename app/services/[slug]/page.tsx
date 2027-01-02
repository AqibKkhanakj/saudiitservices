import { AlsoSearched } from "@/components/ui/AlsoSearched";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articlesEn } from "@/data/articles";
import { industries } from "@/data/industries";
import { getRelatedServices, getService, services } from "@/data/services";
import {
  breadcrumbJsonLd,
  createMetadata,
  faqJsonLd,
  serviceJsonLd,
} from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ServiceIcon } from "@/components/icons/ServiceIcon";
import { StackDiagram } from "@/components/sections/StackDiagram";
import { OutcomeChart } from "@/components/sections/OutcomeChart";
import { HealthCard, WorkLink } from "@/components/work/WorkCard";
import { workServiceSlugs } from "@/data/work";
import { zatca } from "@/data/zatca";
import { FaqList } from "@/components/sections/FaqList";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return createMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}/`,
    keywords: service.keywords,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = getRelatedServices(service);
  const guides = articlesEn.filter((a) => a.service.slug === service.slug || a.alsoFor?.includes(service.slug));
  const served = industries.filter((i) => i.relatedServices.includes(service.slug));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: service.title, path: `/services/${service.slug}/` },
          ]),
          serviceJsonLd({
            name: service.h1,
            description: service.seoDescription,
            path: `/services/${service.slug}/`,
          }),
          faqJsonLd(service.faqs),
        ]}
      />
      <PageHero
        photo={service.slug}
        eyebrow="Service"
        title={service.h1}
        description={service.summary}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services/" },
          { name: service.shortTitle },
        ]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/quote/">Request a quotation</Button>
          <Button href="/contact/" variant="secondary">
            Request a consultation
          </Button>
        </div>
      </PageHero>

      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5 text-base leading-7 text-muted">
            {service.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <aside className="rounded-3xl border border-line bg-white p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sand text-navy">
              <ServiceIcon name={service.icon} />
            </span>
            <h2 className="mt-4 font-display text-2xl text-navy">Full technology stack</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Tools are selected for the operating need, ownership model, and integration
              landscape. The list below is the typical stack for this service.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {service.technologies.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-sand px-3 py-1 text-xs font-medium text-navy"
                >
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>

      <section className="bg-sand/70 py-16">
        <Container>
          <SectionHeading
            eyebrow="How the service is built"
            title={`${service.title} stack, tools, and architecture`}
            description="Each layer has a job: the interface people use, the rules and data behind it, and the controls that keep the system supportable after launch."
          />
          <div className="mt-8">
            <StackDiagram layers={service.stack} />
          </div>
        </Container>
      </section>

      <InfoGrid title="Capabilities" items={service.capabilities} />
      <InfoGrid title="Solutions we deliver" items={service.solutions} tone="sand" />
      <InfoGrid title="What the client receives" items={service.deliverables} />
      <InfoGrid title="Business benefits" items={service.benefits} tone="sand" />

      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Business outcomes"
            title="What usually improves when the service is adopted well"
            description="Organisations typically commission this work to reduce delay, re-entry, and blind spots. The chart shows illustrative operating pressure, not a promised percentage."
          />
          <OutcomeChart bars={service.outcomeBars} />
        </Container>
      </section>

      <section className="bg-navy py-16 text-white">
        <Container>
          <SectionHeading light title="Delivery process" />
          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {service.process.map((step, index) => (
              <li key={step.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-gold">0{index + 1}</p>
                <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-sand/75">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <InfoGrid title="Business use cases" items={service.useCases} tone="sand" />
      <InfoGrid
        title="Industries that use this service"
        items={service.industryFit}
      />

      <section className="bg-sand/70 py-16">
        <Container>
          <SectionHeading
            eyebrow="Worked examples"
            title="Business examples of output and client benefit"
            description="These examples describe typical situations and the kind of output a well-scoped engagement produces. They are not claims about named client projects."
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {service.examples.map((example) => (
              <article key={example.title} className="rounded-3xl border border-line bg-white p-6">
                <h3 className="text-lg font-semibold text-navy">{example.title}</h3>
                <dl className="mt-4 space-y-3 text-sm leading-6 text-muted">
                  <div>
                    <dt className="font-semibold text-navy">Situation</dt>
                    <dd>{example.context}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-navy">Output</dt>
                    <dd>{example.output}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-navy">Benefit</dt>
                    <dd>{example.benefit}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading title="Questions organisations often ask" />
          <FaqList faqs={service.faqs} />
        </Container>
      </section>

      {service.slug === "web-development" && (
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
          <HealthCard lang="en" />
        </div>
      )}
      {workServiceSlugs.includes(service.slug) && <WorkLink lang="en" />}
      {["erp-solutions", "api-development-integration"].includes(service.slug) && (
        <section className="pb-16">
          <Container>
            <Link href="/zatca-e-invoicing/" className="font-semibold text-navy underline">
              {zatca.en.linkLabel}
            </Link>
          </Container>
        </section>
      )}

      {guides.length > 0 && (
        <section className="pb-16">
          <Container>
            <SectionHeading title="Read our guide" />
            <ul className="mt-6 space-y-3">
              {guides.map((a) => (
                <li key={a.slug}>
                  <Link href={`/blog/${a.slug}/`} className="font-semibold text-navy underline">
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {served.length > 0 && (
        <section className="pb-16">
          <Container>
            <SectionHeading title={`${service.shortTitle} by industry`} />
            <ul className="mt-6 flex flex-wrap gap-3">
              {served.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}/`} className="block rounded-full border border-line bg-white px-4 py-2 font-semibold text-navy hover:border-gold/50">
                    {i.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="pb-16">
        <Container>
          <SectionHeading title="Related services" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}/`}
                className="rounded-2xl border border-line bg-white p-5 hover:border-gold/50"
              >
                <h3 className="font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <AlsoSearched path={`/services/${service.slug}/`} lang="en" />
      <CtaBand title={`Discuss ${service.shortTitle} for your organisation`} />
    </>
  );
}

function InfoGrid({
  title,
  items,
  tone = "plain",
}: {
  title: string;
  items: { title: string; description: string }[];
  tone?: "plain" | "sand";
}) {
  return (
    <section className={tone === "sand" ? "bg-sand/70 py-16" : "py-16"}>
      <Container>
        <SectionHeading title={title} />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <article key={item.title} className="rounded-3xl border border-line bg-white p-6">
              <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
