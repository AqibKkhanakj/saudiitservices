import { AnalyticsChoice } from "@/components/layout/AnalyticsChoice";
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
          <p>توضح هذه السياسة البيانات الشخصية التي يجمعها هذا الموقع، وسبب جمعها، وما يمكنك طلبه منا بشأنها.</p>
          <h2 className="pt-4 font-display text-2xl text-navy">ما البيانات التي نجمعها</h2>
          <p>عند إرسال نموذج استشارة أو عرض سعر نجمع ما تكتبه: الاسم والشركة والبريد الإلكتروني والهاتف والمدينة والخدمة المطلوبة وتفاصيل المشروع. المطلوب فقط الاسم والبريد الإلكتروني ورقم الهاتف والرسالة. نرجو عدم إرسال بيانات حساسة كالبيانات الصحية أو أرقام الهوية.</p>
          <h2 className="pt-4 font-display text-2xl text-navy">لماذا نستخدمها</h2>
          <p>نستخدم هذه البيانات للرد عليك وإعداد العرض الذي طلبته. لا نستخدمها لإرسال رسائل تسويقية ولا نبيعها.</p>
          <h2 className="pt-4 font-display text-2xl text-navy">الخدمات التي نعتمد عليها</h2>
          <ul className="list-disc space-y-2 ps-5">
            <li>خدمة Web3Forms توصل النموذج إلى بريدنا.</li>
            <li>تعرض صفحة التواصل خرائط Google. وعند تحميل الخريطة تستلم Google بيانات تقنية مثل عنوان IP، وقد تضع ملفات تعريف الارتباط الخاصة بها.</li>
            <li>شركة Cloudflare تستضيف الموقع وتزودنا بإحصاءات الزيارات. ولا يضع الموقع نفسه أي ملفات ارتباط قبل أن تحدد خيارك بشأن التحليلات.</li>
            <li>لا يعمل Google Analytics إلا إذا ضغطت «موافق». وعندها يستخدم ملفات تعريف الارتباط لقياس الزيارات والصفحات المعروضة والاستفسارات المرسلة والضغط على أزرار واتساب والهاتف والبريد الإلكتروني. <AnalyticsChoice label="تغيير خيار التحليلات" /></li>
            <li>لا يُستخدم واتساب إلا إذا ضغطت أحد أزرار واتساب.</li>
          </ul>
          <p>لهذه الجهات شروطها الخاصة، وقد تعالج البيانات خارج المملكة العربية السعودية.</p>
          <h2 className="pt-4 font-display text-2xl text-navy">مدة الاحتفاظ</h2>
          <p>إذا لم ينتج عن الاستفسار عمل نحذفه خلال 12 شهرًا. وإذا نتج عنه عمل نحتفظ بالسجلات طوال ما يتطلبه العمل والالتزامات النظامية.</p>
          <h2 className="pt-4 font-display text-2xl text-navy">حقوقك</h2>
          <p>يحق لك العلم ببياناتك، والاطلاع عليها، وطلب نسخة منها، وتصحيحها، وإتلافها. وحين نعتمد على موافقتك يحق لك سحبها. نرد خلال 30 يومًا، وإذا احتاج الطلب وقتًا أطول أبلغناك بالسبب، ولا تزيد المدة الإضافية على 30 يومًا.</p>
          <p>ويمكنك أيضًا تقديم شكوى إلى الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا).</p>
          <h2 className="pt-4 font-display text-2xl text-navy">التواصل</h2>
          <p>Earthscapes IT Solutions، الرياض، المملكة العربية السعودية. لأي طلب يخص الخصوصية راسلنا على <a className="font-semibold text-navy" href={`mailto:${siteConfig.email}`}><bdi>{siteConfig.email}</bdi></a>.</p>
          <p>آخر تحديث: 2 يناير 2027.</p>
        </Container>
      </section>
    </>
  );
}
