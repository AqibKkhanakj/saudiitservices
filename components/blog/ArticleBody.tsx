import type { Article } from "@/data/articles";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/sections/FaqList";
import { JsonLd } from "@/components/seo/JsonLd";
import { assetPath } from "@/lib/asset";
import { faqJsonLd } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

export function ArticleBody({ article, path, lang }: { article: Article; path: string; lang: "en" | "ar" }) {
  const label = lang === "ar" ? { faq: "أسئلة شائعة", source: "المصادر", updated: "آخر تحديث: 29 ديسمبر 2026" } : { faq: "Common questions", source: "Sources", updated: "Last updated: 29 December 2026" };
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.description,
            inLanguage: lang,
            datePublished: article.published,
            dateModified: article.published,
            mainEntityOfPage: absoluteUrl(path),
            image: `${siteConfig.url}/og.png`,
            author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
            publisher: { "@type": "Organization", name: siteConfig.name },
          },
          faqJsonLd(article.faqs),
        ]}
      />
      <Container className="max-w-3xl py-14">
        <p className="mb-10 text-sm text-muted">{label.updated}</p>
        {article.sections.map((section) => (
          <section key={section.heading} className="mb-12">
            <h2 className="font-display text-3xl text-navy">{section.heading}</h2>
            {section.blocks.map((block, index) => {
              if (block.type === "p") return <p key={index} className="mt-4 leading-8 text-muted">{block.text}</p>;
              if (block.type === "list")
                return (
                  <ul key={index} className="mt-4 list-disc space-y-3 ps-6 leading-8 text-muted">
                    {block.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                );
              return (
                <div key={index} className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
                  <table className="w-full text-start text-sm sm:text-base">
                    <thead className="bg-sand text-navy">
                      <tr>{block.head.map((cell) => <th key={cell} scope="col" className="px-4 py-3 text-start">{cell}</th>)}</tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row) => (
                        <tr key={row[0]} className="border-t border-line">
                          {row.map((cell) => <td key={cell} className="px-4 py-3 text-ink">{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </section>
        ))}
        <h2 className="font-display text-3xl text-navy">{label.faq}</h2>
        <FaqList faqs={article.faqs} />
        <p className="mt-10">
          <a href={assetPath(`${lang === "ar" ? "/ar" : ""}/services/${article.service.slug}/`)} className="font-semibold text-navy underline">{article.service.label}</a>
        </p>
        <div className="mt-10 border-t border-line pt-6 text-sm text-muted">
          <p className="font-semibold">{label.source}</p>
          <ul className="mt-2 space-y-1">
            {article.sources.map((source) => (
              <li key={source.href}><a href={source.href} rel="noopener" className="underline">{source.label}</a></li>
            ))}
          </ul>
        </div>
      </Container>
    </>
  );
}
