import { ArCta } from "@/components/ar/ArBlocks";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { HealthCard, WorkCard } from "@/components/work/WorkCard";
import { work, workPath } from "@/data/work";
import { health, healthPath } from "@/data/work-health";
import type { Locale } from "@/lib/i18n";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export function WorkIndex({ lang }: { lang: Locale }) {
  const copy = work[lang];
  const root = lang === "ar" ? "/ar" : "";
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: copy.home, path: `${root}/` },
            { name: copy.workTitle, path: `${root}/work/` },
          ]),
          itemListJsonLd(copy.workTitle, [
            { name: copy.cardTitle, path: `${root}${workPath}` },
            { name: health[lang].cardTitle, path: `${root}${healthPath}` },
          ]),
        ]}
      />
      <PageHero
        title={copy.workTitle}
        description={copy.workIntro}
        breadcrumbs={[{ name: copy.home, href: `${root}/` }, { name: copy.workTitle }]}
      />
      <section className="py-16">
        <Container>
          <h2 className="sr-only">{copy.allWork}</h2>
          <WorkCard lang={lang} />
          <div className="mt-8">
            <HealthCard lang={lang} />
          </div>
        </Container>
      </section>
      {lang === "ar" ? <ArCta /> : <CtaBand title={copy.ctaTitle} description={copy.cta} />}
    </>
  );
}
