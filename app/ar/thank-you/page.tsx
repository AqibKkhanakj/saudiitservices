import { createArMetadata } from "@/lib/seo-ar";
import { assetPath } from "@/lib/asset";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata = {
  ...createArMetadata("شكراً لكم", "تم إرسال طلبكم.", "/thank-you/"),
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <>
      <PageHero title="شكراً لكم" description="تم إرسال طلبكم، وسنرد عليكم عبر بيانات التواصل التي أرسلتموها." breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "شكراً لكم" }]} />
      <Container className="flex flex-wrap gap-6 py-14">
        <a className="font-semibold text-navy underline" href={assetPath("/ar/")}>العودة إلى الرئيسية</a>
        <a className="font-semibold text-navy underline" href={assetPath("/ar/work/")}>أعمالنا</a>
      </Container>
    </>
  );
}
