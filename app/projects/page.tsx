import { createMetadata } from "@/lib/seo";
import { appStepsEn, projectsEn } from "@/data/projects";
import { ProjectsBody } from "@/components/projects/ProjectsBody";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = createMetadata({
  title: "Our Work: Fashion Mobile App Project",
  description: "A mobile app and connected store system built by Earthscape Saudia IT Solutions for a fashion company, and how we build mobile apps.",
  path: "/projects/",
});

export default function Page() {
  return (
    <>
      <PageHero title="Our work" description="A system designed and built by our own team. To respect client confidentiality, we do not publish names." breadcrumbs={[{ name: "Home", href: "/" }, { name: "Our work" }]} />
      <ProjectsBody projects={projectsEn} steps={appStepsEn} stepsTitle="How we build a mobile app" note="The graphic is an illustration. The list shows the general scope of this type of system; every client's solution is tailored." base="" featuresTitle="What a system like this typically covers" />
      <CtaBand title="Have a similar project in mind?" />
    </>
  );
}
