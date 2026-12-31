import { PhotoCard } from "@/components/ui/PhotoCard";
import { articlesAr } from "@/data/articles";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { createArMetadata } from "@/lib/seo-ar";

export const metadata = createArMetadata("مقالات تقنية للشركات", "أدلة عملية عن المواقع والبرمجيات وأنظمة ERP وتكاليف التقنية للشركات في السعودية.", "/blog/");

export default function Page() {
  return (
    <>
      <PageHero photo="it-business-analysis" title="المقالات" description="أدلة تقنية عملية للشركات في السعودية." breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "المقالات" }]} />
      <Container className="grid gap-5 py-14">
        {articlesAr.map((article) => (
          <PhotoCard key={article.slug} slug={article.slug} href={`/ar/blog/${article.slug}/`}>
            <h2 className="font-display text-2xl text-white">{article.title}</h2>
            <p className="mt-3 max-w-3xl leading-7 text-white/85">{article.description}</p>
          </PhotoCard>
        ))}
      </Container>
    </>
  );
}
