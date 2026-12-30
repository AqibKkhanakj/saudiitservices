import Link from "next/link";
import { arIndustries } from "@/data/ar-industries";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";
import { createArMetadata } from "@/lib/seo-ar";
import { ArCta } from "@/components/ar/ArBlocks";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";

export const metadata = createArMetadata(
  "حلول تقنية حسب القطاع في السعودية",
  "حلول وبرامج تقنية للقطاعات في السعودية: التجزئة والمقاولات والعقارات والمطاعم والمصانع والتعليم والخدمات اللوجستية وغيرها.",
  "/industries/",
);

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "الرئيسية", path: "/ar/" }, { name: "القطاعات", path: "/ar/industries/" }]),
          itemListJsonLd("القطاعات", arIndustries.map((i) => ({ name: i.title, path: `/ar/industries/${i.slug}/` }))),
        ]}
      />
      <PageHero title="حلول تقنية حسب القطاع في السعودية" description="اختر قطاعك لمعرفة التحديات الشائعة والأنظمة التي يمكننا تطويرها لك." breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "القطاعات" }]} />
      <section className="pb-16">
        <Container>
          <h2 className="sr-only">قائمة القطاعات</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {arIndustries.map((i) => (
              <Link key={i.slug} href={`/ar/industries/${i.slug}/`} className="rounded-3xl border border-line bg-white p-6 shadow-sm hover:border-gold/50">
                <h3 className="text-xl font-semibold text-navy">{i.title}</h3>
                <p className="mt-3 leading-7 text-muted">{i.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <ArCta />
    </>
  );
}
