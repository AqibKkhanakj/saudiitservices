import { createArMetadata } from "@/lib/seo-ar";
import { siteConfig } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata = createArMetadata(
  "سياسة الخصوصية",
  "سياسة الخصوصية لموقع Earthscapes IT Solutions: البيانات التي تُرسل عبر نماذج الاستفسار وكيف نستخدمها ونحميها.",
  "/privacy/",
);

export default function Page() {
  return (
    <>
      <PageHero title="سياسة الخصوصية" description="توضح هذه السياسة كيفية التعامل مع معلومات الاستفسارات المرسلة عبر هذا الموقع." breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "سياسة الخصوصية" }]} />
      <section className="py-16">
        <Container className="max-w-3xl space-y-5 leading-8 text-muted">
          <p>عند طلب استشارة أو عرض سعر نجمع البيانات التي تقدمها، مثل الاسم والشركة والبريد الإلكتروني والهاتف والمدينة ومعلومات المشروع. ونستخدم هذه المعلومات للرد على استفسارك.</p>
          <p>تصلنا نماذج الموقع بالبريد الإلكتروني عبر خدمة Web3Forms وفق شروطها، ولا يُستخدم واتساب إلا إذا ضغطت أحد أزرار واتساب في الموقع.</p>
          <p>لا نبيع معلومات الاستفسارات. ونحتفظ بالمراسلات طوال المدة اللازمة لإدارة النقاش وأي عمل ينتج عنه.</p>
          <p>لأسئلة الخصوصية، تواصل معنا على <a className="font-semibold text-navy" href={`mailto:${siteConfig.email}`}><bdi>{siteConfig.email}</bdi></a>.</p>
        </Container>
      </section>
    </>
  );
}
