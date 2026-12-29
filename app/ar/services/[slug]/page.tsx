import Link from "next/link";
import { notFound } from "next/navigation";
import { articlesAr } from "@/data/articles";
import { arServices, arSteps, getArService } from "@/data/ar";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { createArMetadata } from "@/lib/seo-ar";
import { ArActions, ArCards, ArCta } from "@/components/ar/ArBlocks";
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
      <ArCta />
    </>
  );
}
