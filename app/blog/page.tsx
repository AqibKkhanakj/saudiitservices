import { PhotoCard } from "@/components/ui/PhotoCard";
import { articlesEn } from "@/data/articles";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({ title: "IT Articles for Saudi Businesses", description: "Practical guides on websites, software, ERP, and IT costs for businesses in Saudi Arabia.", path: "/blog/" });

export default function Page() {
  return (
    <>
      <PageHero photo="it-business-analysis" title="Articles" description="Practical IT guides for businesses in Saudi Arabia." breadcrumbs={[{ name: "Home", href: "/" }, { name: "Articles" }]} />
      <Container className="grid gap-5 py-14">
        {articlesEn.map((article) => (
          <PhotoCard key={article.slug} slug={article.slug} href={`/blog/${article.slug}/`}>
            <h2 className="font-display text-2xl text-white">{article.title}</h2>
            <p className="mt-3 max-w-3xl leading-7 text-white/85">{article.description}</p>
          </PhotoCard>
        ))}
      </Container>
    </>
  );
}
