import { AlsoSearched } from "@/components/ui/AlsoSearched";
import { createArMetadata } from "@/lib/seo-ar";
import { ArCta } from "@/components/ar/ArBlocks";
import { ArServiceGrid } from "@/components/ar/ArServiceGrid";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata = createArMetadata(
  "خدمات تقنية المعلومات في الرياض والسعودية",
  "جميع خدماتنا التقنية للشركات في السعودية: المواقع والتطبيقات والبرمجيات وERP وCRM والأتمتة والبيانات والاستشارات.",
  "/services/",
);

export default function Page() {
  return (
    <>
      <PageHero photo="custom-software-development" title="خدمات تقنية المعلومات للشركات" description="اختر الخدمة لمعرفة ما تشمله وكيف يبدأ العمل." breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "الخدمات" }]} />
      <section className="pb-16"><Container><h2 className="sr-only">قائمة الخدمات</h2><ArServiceGrid /></Container></section>
      <AlsoSearched path="/services/" lang="ar" />
      <ArCta />
    </>
  );
}
