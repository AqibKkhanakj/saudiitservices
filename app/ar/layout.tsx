import type { ReactNode } from "react";
import { assetPath } from "@/lib/asset";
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
          <p className="mt-4 flex flex-wrap gap-x-6">
            <a className="hover:text-white" href={assetPath("/ar/quote/")}>طلب عرض سعر</a>
            <a className="hover:text-white" href={assetPath("/ar/privacy/")}>سياسة الخصوصية</a>
            <a className="hover:text-white" href={assetPath("/ar/terms/")}>شروط الاستخدام</a>
          </p>
          <p className="mt-4">© {new Date().getFullYear()} <bdi>{siteConfig.name}</bdi>. جميع الحقوق محفوظة.</p>
        </Container>
      </footer>
    </div>
  );
}
