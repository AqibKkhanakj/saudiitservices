import { cities } from "@/data/cities";
import { breadcrumbJsonLd, createMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { CityBody } from "@/components/sections/CityBody";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";

const path = cities["jeddah"].path;
const t = cities["jeddah"].en;

export const metadata = createMetadata({ title: t.title, description: t.description, path, keywords: [...t.keywords] });

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: t.h1, path }]),
          serviceJsonLd({ name: t.h1, description: t.description, path }),
          faqJsonLd([...t.faqs]),
        ]}
      />
      <PageHero eyebrow={t.eyebrow} title={t.h1} description={t.lead} breadcrumbs={[{ name: "Home", href: "/" }, { name: t.name }]} />
      <CityBody city="jeddah" lang="en" />
      <CtaBand title={`Talk to our team about your ${t.name} project`} description="Send your requirement and we will reply with the next step." />
    </>
  );
}
