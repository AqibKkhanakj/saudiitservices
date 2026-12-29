import Link from "next/link";
import { articlesEn } from "@/data/articles";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({ title: "IT Articles for Saudi Businesses", description: "Practical guides on websites, software, ERP, and IT costs for businesses in Saudi Arabia.", path: "/blog/" });

export default function Page() {
  return (
    <>
      <PageHero title="Articles" description="Practical IT guides for businesses in Saudi Arabia." breadcrumbs={[{ name: "Home", href: "/" }, { name: "Articles" }]} />
      <Container className="grid gap-5 py-14">
        {articlesEn.map((article) => (
          <Link key={article.slug} href={`/blog/${article.slug}/`} className="block rounded-3xl border border-line bg-white p-6 hover:border-gold/50">
            <h2 className="font-display text-2xl text-navy">{article.title}</h2>
            <p className="mt-3 leading-7 text-muted">{article.description}</p>
          </Link>
        ))}
      </Container>
    </>
  );
}
