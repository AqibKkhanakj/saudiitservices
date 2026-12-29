import { notFound } from "next/navigation";
import { articlesAr as articles } from "@/data/articles";
import { ArActions, ArCta } from "@/components/ar/ArBlocks";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { PageHero } from "@/components/sections/PageHero";
import { createArMetadata } from "@/lib/seo-ar";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return createArMetadata(article.seoTitle, article.description, `/blog/${slug}/`);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return (
    <>
      <PageHero title={article.title} description={article.intro} breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "المقالات", href: "/ar/blog/" }, { name: article.shortTitle }]}>
        <ArActions />
      </PageHero>
      <ArticleBody article={article} path={`/ar/blog/${slug}/`} lang="ar" />
      <ArCta />
    </>
  );
}
