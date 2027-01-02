import type { ReactNode } from "react";
import { assetPath } from "@/lib/asset";
import { arIndustries } from "@/data/ar-industries";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import "./ar.css";

export default function ArabicLayout({ children }: { children: ReactNode }) {
  return (
    <div lang="ar" dir="rtl" className="ar-page">
      {children}
      <footer className="bg-navy py-10 text-sm leading-7 text-sand/80">
        <Container>
          <p>المكتب الرئيسي: مبنى 7812، شارع الهواري، حي الملز، الرياض 12831</p>
          <p>مكتب المنطقة الشرقية: مبنى 3532، شارع الثامن والعشرون، حي الثقبة، الخبر 34625</p>
          <p className="mt-6 font-semibold text-gold">القطاعات التي نخدمها</p>
          <p className="flex flex-wrap gap-x-5">
            {arIndustries.map((i) => (
              <a key={i.slug} className="hover:text-white" href={assetPath(`/ar/industries/${i.slug}/`)}>{i.title}</a>
            ))}
          </p>
          <p className="mt-4">
            تابعنا على{" "}
            <a className="text-gold underline underline-offset-2 hover:text-white" href="https://www.linkedin.com/company/earthscape-it-solutions/" target="_blank" rel="noopener">لينكد إن</a>
          </p>
          <p className="mt-2">
            شركتنا للمساحة:{" "}
            <a className="text-gold underline underline-offset-2 hover:text-white" href="https://www.earthscapesurvey.com/" target="_blank" rel="noopener">إيرث سكيب للمسح الراداري والجيوفيزيائي ومساحة الأراضي</a>
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6">
            <a className="hover:text-white" href={assetPath("/ar/quote/")}>طلب عرض سعر</a>
            <a className="hover:text-white" href={assetPath("/ar/zatca-e-invoicing/")}>ربط الفاتورة الإلكترونية</a>
            <a className="hover:text-white" href={assetPath("/ar/it-services-riyadh/")}>شركة تقنية معلومات في الرياض</a>
            <a className="hover:text-white" href={assetPath("/ar/it-services-al-khobar/")}>شركة تقنية معلومات في الخبر</a>
            <a className="hover:text-white" href={assetPath("/ar/it-services-jeddah/")}>شركة برمجة في جدة</a>
            <a className="hover:text-white" href={assetPath("/ar/privacy/")}>سياسة الخصوصية</a>
            <a className="hover:text-white" href={assetPath("/ar/terms/")}>شروط الاستخدام</a>
          </p>
          <p className="mt-4">© {new Date().getFullYear()} <bdi>{siteConfig.name}</bdi>. جميع الحقوق محفوظة.</p>
        </Container>
      </footer>
    </div>
  );
}
