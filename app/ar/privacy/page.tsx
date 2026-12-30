import { createArMetadata } from "@/lib/seo-ar";
import { siteConfig } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata = createArMetadata(
  "سياسة الخصوصية",
  "سياسة الخصوصية لموقع Earthscape IT Solutions ونماذج الاستفسار.",
  "/privacy/",
);

export default function Page() {
  return (
    <>
      <PageHero title="سياسة الخصوصية" description="توضح هذه السياسة كيفية التعامل مع معلومات الاستفسارات المرسلة عبر هذا الموقع." breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "سياسة الخصوصية" }]} />
      <section className="py-16">
        <Container className="max-w-3xl space-y-5 leading-8 text-muted">
          <p>عند طلب استشارة أو عرض سعر نجمع البيانات التي تقدمها، مثل الاسم والشركة والبريد الإلكتروني والهاتف والمدينة ومعلومات المشروع. ونستخدم هذه المعلومات للرد على استفسارك.</p>
          <p>يفتح نموذج عرض السعر في الصفحات العربية تطبيق واتساب برسالة تحتوي على ما كتبته، ولا تصلنا إلا بعد أن ترسلها بنفسك. وتخضع الرسالة لشروط واتساب. أما نماذج الصفحات الإنجليزية فتُعالج عبر خدمة Web3Forms لإيصال الرسالة بالبريد الإلكتروني، وتخضع معالجتها للبيانات التقنية لشروطها الخاصة.</p>
          <p>لا نبيع معلومات الاستفسارات. ونحتفظ بالمراسلات طوال المدة اللازمة لإدارة النقاش وأي عمل ينتج عنه.</p>
          <p>لأسئلة الخصوصية، تواصل معنا على <a className="font-semibold text-navy" href={`mailto:${siteConfig.email}`}><bdi>{siteConfig.email}</bdi></a>.</p>
        </Container>
      </section>
    </>
  );
}
