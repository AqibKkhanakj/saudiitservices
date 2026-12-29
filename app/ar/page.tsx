import { arHomeFaqs, arSteps } from "@/data/ar";
import { faqJsonLd } from "@/lib/seo";
import { createArMetadata } from "@/lib/seo-ar";
import { ArCards, ArCta, ArActions } from "@/components/ar/ArBlocks";
import { ArServiceGrid } from "@/components/ar/ArServiceGrid";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";

export const metadata = createArMetadata(
  "شركة تقنية معلومات وتطوير برمجيات في السعودية",
  "شركة تقنية معلومات في الرياض والخبر: تطوير مواقع وتطبيقات جوال وبرمجيات مخصصة وأنظمة ERP وCRM وتحول رقمي. تواصل معنا.",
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
