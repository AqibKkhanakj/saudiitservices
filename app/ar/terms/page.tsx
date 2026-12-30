import { createArMetadata } from "@/lib/seo-ar";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata = createArMetadata(
  "شروط الاستخدام",
  "شروط استخدام موقع Earthscapes IT Solutions، وما يخص محتوى الموقع ونماذج الاستفسار والروابط الخارجية.",
  "/terms/",
);

export default function Page() {
  return (
    <>
      <PageHero title="شروط الاستخدام" description="تنطبق هذه الشروط على استخدام هذا الموقع. وتخضع أعمال المشاريع، عند التكليف بها، لاتفاقية منفصلة." breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "شروط الاستخدام" }]} />
      <section className="py-16">
        <Container className="max-w-3xl space-y-5 leading-8 text-muted">
          <p>يصف محتوى هذا الموقع الخدمات بصورة عامة. ولا يُعد عرضاً أو عرض سعر أو التزاماً بتقديم نظام محدد إلا بعد الاتفاق على النطاق كتابياً.</p>
          <p>تهدف أوصاف الخدمات إلى مساعدة الشركات على تقييم مدى ملاءمتها. ولا تُؤكد المدد والرسوم والمسؤوليات إلا بعد مرحلة الاستكشاف وعرض سعر أو عقد مكتوب.</p>
          <p>لا يجوز إساءة استخدام الموقع أو محاولة تعطيله أو إرسال استفسارات مخالفة للقانون أو مضللة.</p>
        </Container>
      </section>
    </>
  );
}
