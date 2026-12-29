import Link from "next/link";
import { articlesAr } from "@/data/articles";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { createArMetadata } from "@/lib/seo-ar";

export const metadata = createArMetadata("مقالات تقنية للشركات", "أدلة عملية عن المواقع والبرمجيات وأنظمة ERP وتكاليف التقنية للشركات في السعودية.", "/blog/");

export default function Page() {
  return (
    <>
      <PageHero title="المقالات" description="أدلة تقنية عملية للشركات في السعودية." breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "المقالات" }]} />
      <Container className="grid gap-5 py-14">
        {articlesAr.map((article) => (
          <Link key={article.slug} href={`/ar/blog/${article.slug}/`} className="block rounded-3xl border border-line bg-white p-6 hover:border-gold/50">
            <h2 className="font-display text-2xl text-navy">{article.title}</h2>
            <p className="mt-3 leading-7 text-muted">{article.description}</p>
          </Link>
        ))}
      </Container>
    </>
  );
}
