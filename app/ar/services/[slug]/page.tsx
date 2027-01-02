import { AlsoSearched } from "@/components/ui/AlsoSearched";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articlesAr } from "@/data/articles";
import { arServices, arSteps, getArService } from "@/data/ar";
import { localSearch } from "@/data/local-search";
import { arServiceDepth } from "@/data/ar-service-depth";
import { arIndustries } from "@/data/ar-industries";
import { industries } from "@/data/industries";
import { getService } from "@/data/services";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { createArMetadata } from "@/lib/seo-ar";
import { ArActions, ArCards, ArCta } from "@/components/ar/ArBlocks";
import { HealthCard, WorkLink } from "@/components/work/WorkCard";
import { workServiceSlugs } from "@/data/work";
import { zatca } from "@/data/zatca";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => arServices.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const s = getArService((await params).slug);
  if (!s) return {};
  const local = localSearch[s.slug].ar;
  return createArMetadata(local.title, local.description, `/services/${s.slug}/`, local.keywords);
}

export default async function Page({ params }: Props) {
  const s = getArService((await params).slug);
  if (!s) notFound();
  const path = `/ar/services/${s.slug}/`;
  const depth = arServiceDepth[s.slug];
  const faqs = [...s.faqs, ...depth.faqs, localSearch[s.slug].ar.faq];
  const guides = articlesAr.filter((a) => a.service.slug === s.slug || a.alsoFor?.includes(s.slug));
  const links = [
    { title: "خدمات مرتبطة", items: (getService(s.slug)?.related ?? []).flatMap((slug) => getArService(slug) ?? []).map((x) => ({ href: `/ar/services/${x.slug}/`, label: x.title })) },
    {
      title: "قطاعات نخدمها",
      items: arIndustries
        .filter((i) => industries.some((e) => e.slug === i.slug && e.relatedServices.includes(s.slug)))
        .map((i) => ({ href: `/ar/industries/${i.slug}/`, label: i.title })),
    },
  ].filter((group) => group.items.length > 0);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "الرئيسية", path: "/ar/" }, { name: "الخدمات", path: "/ar/services/" }, { name: s.title, path }]),
          serviceJsonLd({ name: s.title, description: s.description, path }),
          faqJsonLd(faqs),
        ]}
      />
      <PageHero photo={s.slug} title={`${s.title} في السعودية`} description={s.summary} breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "الخدمات", href: "/ar/services/" }, { name: s.title }]}>
        <ArActions />
      </PageHero>
      <Container className="pt-14">
        <div className="max-w-3xl space-y-5 text-lg leading-9 text-muted">
          {[s.intro, ...depth.more].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Container>
      <ArCards title="ماذا تشمل الخدمة" items={s.items} />
      <ArCards title="حلول نقدمها" items={depth.solutions} />
      <ArCards title="ماذا تستلم" items={depth.deliverables} />
      <ArCards title="الفائدة لأعمالكم" items={depth.benefits} />
      <ArCards title="مراحل العمل" items={arSteps} />
      <section className="pb-16">
        <Container>
          <h2 className="text-3xl text-navy">أمثلة توضيحية</h2>
          <p className="mt-3 max-w-3xl leading-8 text-muted">هذه أمثلة لمواقف معتادة وما يمكن أن ينتج عن العمل، وليست وصفاً لمشاريع عملاء محددين.</p>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {depth.examples.map((e) => (
              <article key={e.title} className="rounded-3xl border border-line bg-white p-6">
                <h3 className="text-lg font-semibold text-navy">{e.title}</h3>
                <dl className="mt-4 space-y-3 leading-8 text-muted">
                  <div><dt className="font-semibold text-navy">الوضع</dt><dd>{e.context}</dd></div>
                  <div><dt className="font-semibold text-navy">المخرج</dt><dd>{e.output}</dd></div>
                  <div><dt className="font-semibold text-navy">الفائدة</dt><dd>{e.benefit}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="pb-16">
        <Container>
          <h2 className="text-3xl text-navy">أسئلة شائعة</h2>
          <FaqList faqs={faqs} />
        </Container>
      </section>
      {s.slug === "web-development" && (
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
          <HealthCard lang="ar" />
        </div>
      )}
      {workServiceSlugs.includes(s.slug) && <WorkLink lang="ar" />}
      {["erp-solutions", "api-development-integration"].includes(s.slug) && (
        <section className="pb-16">
          <Container>
            <Link href="/ar/zatca-e-invoicing/" className="font-semibold text-navy underline">
              {zatca.ar.linkLabel}
            </Link>
          </Container>
        </section>
      )}
      {guides.length > 0 && (
        <section className="pb-16">
          <Container>
            <h2 className="text-3xl text-navy">اقرأ دليلنا</h2>
            <ul className="mt-6 space-y-3">
              {guides.map((a) => (
                <li key={a.slug}>
                  <Link href={`/ar/blog/${a.slug}/`} className="font-semibold text-navy underline">
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
      {links.map((group) => (
        <section key={group.title} className="pb-14">
          <Container>
            <h2 className="text-3xl text-navy">{group.title}</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-full border border-line bg-white px-4 py-2 font-semibold text-navy hover:border-gold/50">{item.label}</Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ))}
      <AlsoSearched path={`/services/${s.slug}/`} lang="ar" />
      <ArCta />
    </>
  );
}
