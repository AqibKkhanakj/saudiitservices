import { WorkLink } from "@/components/work/WorkCard";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArService } from "@/data/ar";
import { arIndustries, getArIndustry } from "@/data/ar-industries";
import { getIndustry } from "@/data/industries";
import { industryDepth } from "@/data/industry-depth";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { createArMetadata } from "@/lib/seo-ar";
import { ArActions, ArCards, ArCta } from "@/components/ar/ArBlocks";
import { GuideLinks } from "@/components/blog/GuideLinks";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => arIndustries.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const i = getArIndustry((await params).slug);
  return i ? createArMetadata(i.seoTitle, i.description, `/industries/${i.slug}/`) : {};
}

export default async function Page({ params }: Props) {
  const i = getArIndustry((await params).slug);
  if (!i) notFound();
  const path = `/ar/industries/${i.slug}/`;
  const depth = industryDepth[i.slug].ar;
  const faqs = [i.faq, ...depth.faqs];
  const related = (getIndustry(i.slug)?.relatedServices ?? []).flatMap((slug) => getArService(slug) ?? []);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "الرئيسية", path: "/ar/" }, { name: "القطاعات", path: "/ar/industries/" }, { name: i.title, path }]),
          faqJsonLd(faqs),
        ]}
      />
      <PageHero title={i.h1} description={i.summary} breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "القطاعات", href: "/ar/industries/" }, { name: i.title }]}>
        <ArActions />
      </PageHero>
      <Container className="pt-14">
        <div className="max-w-3xl space-y-5 text-lg leading-9 text-muted">
          <p>{i.intro}</p>
          <p>{depth.more}</p>
        </div>
      </Container>
      <ArCards title="التحديات الشائعة" items={i.challenges} />
      <ArCards title="الحلول التي نقدمها" items={i.solutions} />
      <ArCards title="من أين يبدأ العمل عادةً" items={depth.start.map((x) => [x.title, x.description])} />
      <ArCards title="مؤشرات تستحق المتابعة" items={depth.measures.map((x) => [x.title, x.description])} />
      <section className="pb-14">
        <Container>
          <h2 className="text-3xl text-navy">مثال توضيحي</h2>
          <article className="mt-8 rounded-3xl border border-line bg-white p-6 leading-8 text-muted">
            <h3 className="text-lg font-semibold text-navy">{i.example.title}</h3>
            <p className="mt-3"><strong className="text-navy">الوضع: </strong>{i.example.context}</p>
            <p><strong className="text-navy">الحل المقترح: </strong>{i.example.output}</p>
            <p><strong className="text-navy">الفائدة: </strong>{i.example.benefit}</p>
          </article>
        </Container>
      </section>
      <section className="pb-14">
        <Container>
          <h2 className="text-3xl text-navy">خدمات مرتبطة</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {related.map((s) => (
              <li key={s.slug}>
                <Link href={`/ar/services/${s.slug}/`} className="block rounded-full border border-line bg-white px-4 py-2 font-semibold text-navy hover:border-gold/50">{s.title}</Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="pb-16">
        <Container>
          <h2 className="text-3xl text-navy">أسئلة شائعة</h2>
          <FaqList faqs={faqs} />
        </Container>
      </section>
      {["retail", "ecommerce"].includes(i.slug) && <WorkLink lang="ar" />}
      <GuideLinks lang="ar" title="أدلة مفيدة" services={related.map((s) => s.slug)} />
      <ArCta />
    </>
  );
}
