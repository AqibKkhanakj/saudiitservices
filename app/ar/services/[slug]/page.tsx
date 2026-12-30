import Link from "next/link";
import { notFound } from "next/navigation";
import { articlesAr } from "@/data/articles";
import { arServices, arSteps, getArService } from "@/data/ar";
import { arIndustries } from "@/data/ar-industries";
import { industries } from "@/data/industries";
import { getService } from "@/data/services";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { createArMetadata } from "@/lib/seo-ar";
import { ArActions, ArCards, ArCta } from "@/components/ar/ArBlocks";
import { WorkLink } from "@/components/work/WorkCard";
import { workServiceSlugs } from "@/data/work";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => arServices.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const s = getArService((await params).slug);
  return s ? createArMetadata(s.seoTitle, s.description, `/services/${s.slug}/`) : {};
}

export default async function Page({ params }: Props) {
  const s = getArService((await params).slug);
  if (!s) notFound();
  const path = `/ar/services/${s.slug}/`;
  const guides = articlesAr.filter((a) => a.service.slug === s.slug);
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
          faqJsonLd(s.faqs),
        ]}
      />
      <PageHero title={`${s.title} في السعودية`} description={s.summary} breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "الخدمات", href: "/ar/services/" }, { name: s.title }]}>
        <ArActions />
      </PageHero>
      <Container className="pt-14"><p className="max-w-3xl text-lg leading-9 text-muted">{s.intro}</p></Container>
      <ArCards title="ماذا تشمل الخدمة" items={s.items} />
      <ArCards title="مراحل العمل" items={arSteps} />
      <section className="pb-16">
        <Container>
          <h2 className="text-3xl text-navy">أسئلة شائعة</h2>
          <FaqList faqs={s.faqs} />
        </Container>
      </section>
      {workServiceSlugs.includes(s.slug) && <WorkLink lang="ar" />}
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
      <ArCta />
    </>
  );
}
