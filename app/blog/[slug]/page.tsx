import { notFound } from "next/navigation";
import { articlesEn as articles } from "@/data/articles";
import { whatsappUrl } from "@/components/ar/ArBlocks";
import { GuideLinks } from "@/components/blog/GuideLinks";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { zatca, zatcaArticle } from "@/data/zatca";
import { assetPath } from "@/lib/asset";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return createMetadata({ title: article.seoTitle, description: article.description, path: `/blog/${slug}/`, keywords: article.keywords });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Articles", path: "/blog/" }, { name: article.shortTitle, path: `/blog/${slug}/` }])} />
      <PageHero photo={slug} title={article.title} description={article.intro} breadcrumbs={[{ name: "Home", href: "/" }, { name: "Articles", href: "/blog/" }, { name: article.shortTitle }]}>
        <a href={whatsappUrl} className="mt-8 inline-flex rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy">Ask on WhatsApp</a>
      </PageHero>
      <ArticleBody article={article} path={`/blog/${slug}/`} lang="en" />
      {slug === zatcaArticle && (
        <p className="mx-auto w-full max-w-3xl px-5 pb-10">
          <a href={assetPath("/zatca-e-invoicing/")} className="font-semibold text-navy underline">{zatca.en.linkLabel}</a>
        </p>
      )}
      <GuideLinks lang="en" title="Read next" exclude={slug} />
      <CtaBand />
    </>
  );
}
