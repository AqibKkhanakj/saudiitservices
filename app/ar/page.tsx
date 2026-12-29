import { arHomeFaqs, arSteps } from "@/data/ar";
import { faqJsonLd } from "@/lib/seo";
import { createArMetadata } from "@/lib/seo-ar";
import { ArCards, ArCta, ArActions } from "@/components/ar/ArBlocks";
import { ArServiceGrid } from "@/components/ar/ArServiceGrid";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";

export const metadata = createArMetadata(
  "شركة تقنية معلومات وتطوير برمجيات في السعودية",
  "شركة تقنية معلومات تخدم الرياض وجدة والدمام والخبر وجميع مدن السعودية: تطوير مواقع وتطبيقات وبرمجيات وأنظمة ERP وCRM. تواصل معنا.",
  "/",
);

export default function Page() {
  return (
    <>
      <JsonLd data={faqJsonLd(arHomeFaqs)} />
      <PageHero
        eyebrow="خدمات تقنية المعلومات"
        title="تطوير البرمجيات وخدمات تقنية المعلومات في السعودية"
        description="نساعد الشركات الناشئة والصغيرة والمتوسطة والكبيرة على تصميم وبناء وتحسين المواقع وتطبيقات الجوال والبرمجيات وأنظمة ERP وCRM، من مكتبينا في الرياض والخبر."
        breadcrumbs={[{ name: "الرئيسية" }]}
      >
        <ArActions />
      </PageHero>
      <section className="py-16">
        <Container>
          <h2 className="text-3xl text-navy">خدماتنا</h2>
          <ArServiceGrid />
        </Container>
      </section>
      <section className="bg-sand/70 py-14">
        <Container>
          <h2 className="text-3xl text-navy">المدن التي نخدمها</h2>
          <p className="mt-4 leading-8 text-muted">من مكتبينا في الرياض والخبر نخدم الشركات في المدن الرئيسية في السعودية.</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {siteConfig.cities.map((city) => (
              <li key={city.en} className="rounded-full border border-line bg-white px-4 py-2 text-navy">{city.ar}</li>
            ))}
          </ul>
        </Container>
      </section>
      <ArCards title="كيف نعمل" items={arSteps} />
      <section className="pb-16">
        <Container>
          <h2 className="text-3xl text-navy">أسئلة شائعة</h2>
          <FaqList faqs={arHomeFaqs} />
        </Container>
      </section>
      <ArCta />
    </>
  );
}
