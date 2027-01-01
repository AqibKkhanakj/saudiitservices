import { zatca, zatcaPath } from "@/data/zatca";
import { breadcrumbJsonLd, createMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ZatcaBody } from "@/components/sections/ZatcaBody";

const t = zatca.en;

export const metadata = createMetadata({ title: t.title, description: t.description, path: zatcaPath, keywords: t.keywords });

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: t.linkLabel, path: zatcaPath }]),
          serviceJsonLd({ name: t.h1, description: t.description, path: zatcaPath }),
          faqJsonLd(t.faqs),
        ]}
      />
      <PageHero eyebrow={t.eyebrow} title={t.h1} description={t.lead} breadcrumbs={[{ name: "Home", href: "/" }, { name: t.linkLabel }]} />
      <ZatcaBody lang="en" />
      <CtaBand title="Check your ZATCA setup before 1 February" description="Tell us which software you use and how many branches you have. We will reply with the next step." />
    </>
  );
}
