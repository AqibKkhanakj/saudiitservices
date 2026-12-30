import { breadcrumbJsonLd } from "@/lib/seo";
import { createArMetadata } from "@/lib/seo-ar";
import { ArActions, ArCards, ArCta } from "@/components/ar/ArBlocks";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";

export const metadata = createArMetadata(
  "من نحن | شركة برمجيات في السعودية",
  "تعرف على Earthscapes IT Solutions، شركة برمجيات واستشارات تقنية مكتبها الرئيسي في الرياض ومكتب عملياتها في الخبر.",
  "/about/",
);

const values: [string, string][] = [
  ["الوضوح قبل التنفيذ", "نتفق على المتطلبات والنطاق ومقاييس النجاح قبل التوسع في العمل."],
  ["حلول تناسب طريقة عملك", "نراعي الفرق الموزعة واللغتين العربية والإنجليزية وإجراءات الشراء في الشركات."],
  ["تواصل مباشر", "نكتب التوصيات والنطاق والشروط التجارية بوضوح قبل البدء."],
  ["تقنية قابلة للصيانة", "نختار بنية تستطيع شركتك دعمها وتوسعتها لاحقاً."],
];

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "الرئيسية", path: "/ar/" }, { name: "من نحن", path: "/ar/about/" }])} />
      <PageHero
        title="شريك تقني يركز على أنظمة مفيدة"
        description="Earthscapes IT Solutions شركة تقنية معلومات تصمم وتنفذ البرمجيات والأنظمة وتقدم استشارات تقنية للشركات في السعودية والمنطقة والعالم."
        breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "من نحن" }]}
      >
        <ArActions />
      </PageHero>
      <Container className="space-y-5 pt-14 text-lg leading-9 text-muted">
        <p className="max-w-3xl">تستثمر الشركات في القنوات الرقمية والأنظمة والبيانات. والسؤال المهم هو: أي الإجراءات وقرارات الإدارة وتجارب العملاء تحتاج إلى برامج أفضل؟ مكتبنا الرئيسي في الرياض، ولدينا مكتب عمليات للمنطقة الشرقية في الخبر.</p>
        <p className="max-w-3xl">يشمل عملنا تطوير المواقع والتطبيقات والبرمجيات المخصصة وأنظمة CRM وERP والأتمتة والتحليلات والتكامل والاستشارات. ويمكن أن يبدأ العمل باستشارة أو عرض سعر أو مرحلة استكشاف قصيرة.</p>
        <p className="max-w-3xl">تمنح رؤية السعودية 2030 سياقاً مهماً للقدرات الرقمية وجودة الخدمة، ونحرص على ربط توصياتنا بأهداف العميل التشغيلية.</p>
        <p className="max-w-3xl">لأعمال المسح الراداري وكشف المرافق والمسح الجيوفيزيائي ومساحة الأراضي، تفضل بزيارة <a href="https://www.earthscapesurvey.com/" target="_blank" rel="noopener" className="font-semibold text-navy underline">شركتنا للمساحة إيرث سكيب</a>.</p>
      </Container>
      <ArCards title="كيف نتعامل مع مشروعك" items={values} />
      <ArCta />
    </>
  );
}
