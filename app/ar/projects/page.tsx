import { createArMetadata } from "@/lib/seo-ar";
import { appStepsAr, projectsAr } from "@/data/projects";
import { ArCta } from "@/components/ar/ArBlocks";
import { ProjectsBody } from "@/components/projects/ProjectsBody";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = createArMetadata(
  "أعمالنا: مشروع تطبيق جوال للأزياء",
  "تطبيق جوال ونظام مرتبط بالمتاجر طوره فريق إيرث سكيب لشركة أزياء، وكيف نبني تطبيقات الجوال.",
  "/projects/",
);

export default function Page() {
  return (
    <>
      <PageHero title="أعمالنا" description="نظام صممه وطوره فريقنا. حفاظًا على خصوصية العملاء لا ننشر أسماءهم." breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "أعمالنا" }]} />
      <ProjectsBody projects={projectsAr} steps={appStepsAr} stepsTitle="كيف نبني تطبيق الجوال" note="الرسم توضيحي. تعرض القائمة النطاق العام لهذا النوع من الأنظمة، ويُصمم حل كل عميل حسب احتياجه." base="/ar" featuresTitle="ما يغطيه عادةً نظام من هذا النوع" />
      <ArCta />
    </>
  );
}
