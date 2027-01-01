import { zatca, zatcaPath } from "@/data/zatca";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { createArMetadata } from "@/lib/seo-ar";
import { ArActions, ArCta } from "@/components/ar/ArBlocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { ZatcaBody } from "@/components/sections/ZatcaBody";

const t = zatca.ar;
const path = `/ar${zatcaPath}`;

export const metadata = createArMetadata(t.title, t.description, zatcaPath, t.keywords);

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "الرئيسية", path: "/ar/" }, { name: t.linkLabel, path }]),
          serviceJsonLd({ name: t.h1, description: t.description, path }),
          faqJsonLd(t.faqs),
        ]}
      />
      <PageHero eyebrow={t.eyebrow} title={t.h1} description={t.lead} breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: t.linkLabel }]}>
        <ArActions />
      </PageHero>
      <ZatcaBody lang="ar" />
      <ArCta />
    </>
  );
}
