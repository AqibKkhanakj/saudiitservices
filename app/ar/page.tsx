import { AlsoSearched } from "@/components/ui/AlsoSearched";
import { TechStack } from "@/components/home/TechStack";
import { arIndustries } from "@/data/ar-industries";
import { arHomeFaqs, arServices, arSteps } from "@/data/ar";
import { faqJsonLd } from "@/lib/seo";
import { createArMetadata } from "@/lib/seo-ar";
import { ArCta, ArActions } from "@/components/ar/ArBlocks";
import { IndustryGrid } from "@/components/home/IndustryGrid";
import { HomeHero } from "@/components/home/HomeHero";
import { ServiceMosaic } from "@/components/home/ServiceMosaic";
import { HomeSteps } from "@/components/home/HomeSteps";
import { GuideLinks } from "@/components/blog/GuideLinks";
import { FaqList } from "@/components/sections/FaqList";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { WorkSection } from "@/components/work/WorkCard";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";

export const metadata = createArMetadata(
  "شركة تقنية معلومات في الرياض | خدمات تقنية وبرمجيات في السعودية",
  "شركة برمجيات تخدم الرياض وجدة والدمام والخبر وجميع مدن السعودية: تصميم مواقع، تصميم تطبيقات، استشارات تقنية، وأنظمة ERP وCRM. تواصل معنا.",
  "/",
  ["شركة تقنية معلومات", "خدمات تقنية المعلومات في السعودية", "شركة برمجيات في الرياض", "شركة تقنية في جدة", "شركة برمجة في الدمام"],
);

export default function Page() {
  return (
    <div className="home" dir="rtl">
      <JsonLd data={faqJsonLd(arHomeFaqs)} />
      <HomeHero
        imageAlt="لوحة بيانات للأعمال على حاسوب محمول"
      >
        <Breadcrumbs items={[{ name: "الرئيسية" }]} light />
        <p className="mt-6 text-sm font-semibold text-gold">خدمات تقنية المعلومات</p>
        <h1 className="mt-4 text-4xl leading-tight text-white sm:text-5xl">تطوير البرمجيات وخدمات تقنية المعلومات في السعودية</h1>
        <p className="mt-5 text-lg leading-8 text-sand/80">نحن شركة برمجيات في السعودية نقدم خدمات تصميم مواقع إلكترونية، وتصميم تطبيقات الجوال، واستشارات تقنية، وتطوير أنظمة ERP وCRM للشركات الناشئة والصغيرة والمتوسطة والكبيرة، من مكتبينا في الرياض والخبر.</p>
        <ArActions />
      </HomeHero>
      <section className="py-16">
        <Container>
          <h2 className="text-3xl text-navy">خدماتنا</h2>
          <ServiceMosaic items={arServices} base="/ar/services/" more="عرض الخدمة ←" />
        </Container>
      </section>
      <WorkSection lang="ar" />

      <section className="py-14">
        <Container>
          <h2 className="text-3xl text-navy">المدن التي نخدمها</h2>
          <p className="mt-4 leading-8 text-muted">شركة تقنية معلومات لها مكاتب في الرياض والخبر، تخدم جدة والدمام وجميع المدن الرئيسية بتصميم المواقع وتطبيقات الجوال وأنظمة ERP وCRM والسيو والاستشارات التقنية.</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {siteConfig.cities.map((city) => (
              <li key={city.en} className="rounded-full border border-line bg-white px-4 py-2 text-navy">{city.ar}</li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="pt-14">
        <Container>
          <h2 className="text-3xl text-navy">القطاعات التي نخدمها</h2>
          <IndustryGrid items={arIndustries} base="/ar/industries/" />
        </Container>
      </section>
      <section className="home-dark mt-14 py-16 text-white">
        <Container>
          <h2 className="text-3xl">كيف نعمل</h2>
          <HomeSteps items={arSteps} />
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <h2 className="text-3xl text-navy">أسئلة شائعة</h2>
          <FaqList faqs={arHomeFaqs} />
        </Container>
      </section>
      <GuideLinks lang="ar" title="أدلة ومقالات" />
      <TechStack lang="ar" />
      <AlsoSearched path="/" lang="ar" />
      <ArCta />
    </div>
  );
}
