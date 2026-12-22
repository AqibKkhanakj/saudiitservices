import Link from "next/link";
import { notFound } from "next/navigation";
import { getRelatedServices, getService, services } from "@/data/services";
import {
  breadcrumbJsonLd,
  createMetadata,
  serviceJsonLd,
} from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ServiceIcon } from "@/components/icons/ServiceIcon";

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
            name: service.title,
            description: service.seoDescription,
            path: `/services/${service.slug}/`,
          }),
        ]}
      />
      <PageHero
        eyebrow="Service"
        title={service.title}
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
            <h2 className="mt-4 font-display text-2xl text-navy">Technologies</h2>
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

      <InfoGrid title="Capabilities" items={service.capabilities} />
      <InfoGrid title="Solutions" items={service.solutions} tone="sand" />
      <InfoGrid title="Business benefits" items={service.benefits} />

      <section className="bg-navy py-16 text-white">
        <Container>
          <SectionHeading light title="Development process" />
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

      <InfoGrid title="Saudi business use cases" items={service.useCases} tone="sand" />

      <section className="py-16">
        <Container>
          <SectionHeading title="Questions organisations often ask" />
          <div className="mt-8 space-y-4">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="rounded-2xl border border-line bg-white p-5">
                <summary className="cursor-pointer font-semibold text-navy">{faq.question}</summary>
                <p className="mt-3 text-sm leading-6 text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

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
      <CtaBand title={`Discuss ${service.shortTitle.toLowerCase()} for your organisation`} />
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
