import { notFound } from "next/navigation";
import { articlesAr as articles } from "@/data/articles";
import { ArActions, ArCta } from "@/components/ar/ArBlocks";
import { GuideLinks } from "@/components/blog/GuideLinks";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { createArMetadata } from "@/lib/seo-ar";
import { zatca, zatcaArticle } from "@/data/zatca";
import { assetPath } from "@/lib/asset";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return createArMetadata(article.seoTitle, article.description, `/blog/${slug}/`, article.keywords);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "الرئيسية", path: "/ar/" }, { name: "المقالات", path: "/ar/blog/" }, { name: article.shortTitle, path: `/ar/blog/${slug}/` }])} />
      <PageHero photo={slug} title={article.title} description={article.intro} breadcrumbs={[{ name: "الرئيسية", href: "/ar/" }, { name: "المقالات", href: "/ar/blog/" }, { name: article.shortTitle }]}>
        <ArActions />
      </PageHero>
      <ArticleBody article={article} path={`/ar/blog/${slug}/`} lang="ar" />
      {slug === zatcaArticle && (
        <p className="mx-auto w-full max-w-3xl px-5 pb-10">
          <a href={assetPath("/ar/zatca-e-invoicing/")} className="font-semibold text-navy underline">{zatca.ar.linkLabel}</a>
        </p>
      )}
      <GuideLinks lang="ar" title="اقرأ أيضاً" exclude={slug} />
      <ArCta />
    </>
  );
}
