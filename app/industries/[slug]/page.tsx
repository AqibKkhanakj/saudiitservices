import { HealthCard, WorkLink } from "@/components/work/WorkCard";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getIndustry, industries } from "@/data/industries";
import { industryDepth } from "@/data/industry-depth";
import { getService } from "@/data/services";
import { breadcrumbJsonLd, createMetadata, faqJsonLd } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { GuideLinks } from "@/components/blog/GuideLinks";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};

  return createMetadata({
    title: industry.seoTitle,
    description: industry.seoDescription,
    path: `/industries/${industry.slug}/`,
    keywords: industry.keywords,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const depth = industryDepth[industry.slug].en;
  const faqs = [...industry.faqs, ...depth.faqs];
  const related = industry.relatedServices
    .map((serviceSlug) => getService(serviceSlug))
    .filter((item) => Boolean(item));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries/" },
            { name: industry.title, path: `/industries/${industry.slug}/` },
          ]),
          faqJsonLd(faqs),
        ]}
      />
      <PageHero
        eyebrow="Industry"
        title={`${industry.title} IT solutions`}
        description={industry.summary}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries/" },
          { name: industry.title },
        ]}
      />
      <section className="py-16">
        <Container className="max-w-3xl space-y-5 text-base leading-7 text-muted">
          {industry.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>{depth.more}</p>
        </Container>
      </section>
      <section className="bg-sand/70 py-16">
        <Container>
          <SectionHeading title="Common operating challenges" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {industry.challenges.map((item) => (
              <article key={item.title} className="rounded-3xl border border-line bg-white p-6">
                <h3 className="font-semibold text-navy">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <SectionHeading title="How technology can help" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {industry.solutions.map((item) => (
              <article key={item.title} className="rounded-3xl border border-line bg-white p-6">
                <h3 className="font-semibold text-navy">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      {[
        { title: `Where ${industry.title.toLowerCase()} projects usually start`, items: depth.start },
        { title: "What to measure", items: depth.measures },
      ].map((group) => (
        <section key={group.title} className="pb-16">
          <Container>
            <SectionHeading title={group.title} />
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {group.items.map((item) => (
                <article key={item.title} className="rounded-3xl border border-line bg-white p-6">
                  <h3 className="font-semibold text-navy">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ))}
      <section className="bg-sand/70 py-16">
        <Container>
          <SectionHeading
            title="Example of output and benefit"
            description="These examples describe typical operating situations. They are not claims about named client projects."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {industry.examples.map((example) => (
              <article key={example.title} className="rounded-3xl border border-line bg-white p-6">
                <h3 className="text-lg font-semibold text-navy">{example.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{example.context}</p>
                <p className="mt-3 text-sm leading-6 text-muted">
                  <span className="font-semibold text-navy">Output: </span>
                  {example.output}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted">
                  <span className="font-semibold text-navy">Benefit: </span>
                  {example.benefit}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <SectionHeading title="Relevant services" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((service) =>
              service ? (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}/`}
                  className="rounded-2xl border border-line bg-white p-5 hover:border-gold/50"
                >
                  <h3 className="font-semibold text-navy">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{service.summary}</p>
                </Link>
              ) : null,
            )}
          </div>
        </Container>
      </section>
      <section className="pb-16">
        <Container>
          <SectionHeading title="Questions organisations often ask" />
          <FaqList faqs={faqs} />
        </Container>
      </section>
      {industry.slug === "healthcare" && (
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
          <HealthCard lang="en" />
        </div>
      )}
      {["retail", "ecommerce"].includes(industry.slug) && <WorkLink lang="en" />}
      <GuideLinks lang="en" title="Helpful guides" services={industry.relatedServices} />
      <CtaBand title={`Discuss ${industry.title.toLowerCase()} systems for your organisation`} />
    </>
  );
}
