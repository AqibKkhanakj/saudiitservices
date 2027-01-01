import { cities } from "@/data/cities";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { createArMetadata } from "@/lib/seo-ar";
import { ArActions, ArCta } from "@/components/ar/ArBlocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { CityBody } from "@/components/sections/CityBody";
import { PageHero } from "@/components/sections/PageHero";

const page = cities["al-khobar"].path;
const path = `/ar${page}`;
const t = cities["al-khobar"].ar;

export const metadata = createArMetadata(t.title, t.description, page, [...t.keywords]);

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "الرئيسية", path: "/ar/" }, { name: t.h1, path }]),
          serviceJsonLd({ name: t.h1, description: t.description, path }),
          faqJsonLd([...t.faqs]),
        ]}
      />
      <PageHero eyebrow={t.eyebrow} title={t.h1} description={t.lead} breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: t.name }]}>
        <ArActions />
      </PageHero>
      <CityBody city="al-khobar" lang="ar" />
      <ArCta />
    </>
  );
}
