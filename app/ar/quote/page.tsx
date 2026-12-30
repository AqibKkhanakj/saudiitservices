import { breadcrumbJsonLd } from "@/lib/seo";
import { createArMetadata } from "@/lib/seo-ar";
import { siteConfig } from "@/lib/site";
import { ArQuoteForm } from "@/components/ar/ArQuoteForm";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";

export const metadata = createArMetadata(
  "اطلب عرض سعر | تصميم مواقع وتطبيقات وبرمجيات",
  "اطلب عرض سعر لتصميم موقع أو تطبيق جوال أو برنامج مخصص أو نظام ERP أو CRM أو استشارات تقنية لشركتك في السعودية.",
  "/quote/",
);

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "الرئيسية", path: "/ar/" }, { name: "طلب عرض سعر", path: "/ar/quote/" }])} />
      <PageHero title="اطلب عرض سعر لمشروعك" description="أخبرنا بالخدمة التي تحتاجها والفرق المعنية والأنظمة المستخدمة حالياً. كلما كان الوصف أوضح كان عرض السعر أدق." breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "طلب عرض سعر" }]} />
      <section className="py-16">
        <Container className="max-w-3xl">
          <ArQuoteForm />
          <p className="mt-6 leading-8 text-muted">تفضل البريد الإلكتروني؟ راسلنا على <a className="font-semibold text-navy" href={`mailto:${siteConfig.email}`}><bdi>{siteConfig.email}</bdi></a>.</p>
        </Container>
      </section>
    </>
  );
}
