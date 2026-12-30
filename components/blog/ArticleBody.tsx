import type { Article } from "@/data/articles";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/sections/FaqList";
import { JsonLd } from "@/components/seo/JsonLd";
import { assetPath } from "@/lib/asset";
import { faqJsonLd } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

function BarChart({ label, suffix, items }: { label: string; suffix: string; items: [string, number][] }) {
  const max = Math.max(...items.map(([, value]) => value));
  return (
    <figure className="mt-6 rounded-2xl border border-line bg-white p-6">
      <figcaption className="font-semibold text-navy">{label}</figcaption>
      <ul className="mt-5 space-y-4">
        {items.map(([name, value]) => (
          <li key={name}>
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-ink">{name}</span>
              <span className="font-semibold text-navy">{value.toLocaleString("en-US")} {suffix}</span>
            </div>
            <div className="mt-2 h-3 rounded-full bg-sand">
              <div className="h-3 rounded-full bg-gold" style={{ width: `${(value / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

// Government, vendor and law or audit firm pages pass a normal link; other IT sellers cited for prices get nofollow.
const officialSource = /^https:\/\/(www\.)?(zatca\.gov\.sa|spa\.gov\.sa|misa\.gov\.sa|scbc\.gov\.sa|microsoft\.com|learn\.microsoft\.com|salla\.com|zid\.sa|kpmg\.com|cms\.law|gowlingwlg\.com)\//;

export function ArticleBody({ article, path, lang }: { article: Article; path: string; lang: "en" | "ar" }) {
  const date = new Date(`${article.published}T00:00:00Z`).toLocaleDateString(lang === "ar" ? "ar-u-nu-latn-ca-gregory" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const label = lang === "ar" ? { faq: "أسئلة شائعة", source: "المصادر", contents: "في هذا المقال", updated: `آخر تحديث: ${date}` } : { faq: "Common questions", source: "Sources", contents: "In this article", updated: `Last updated: ${date}` };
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
        <nav aria-label={label.contents} className="mb-12 rounded-2xl border border-line bg-white p-6">
          <p className="font-semibold text-navy">{label.contents}</p>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-sm leading-6 text-muted">
            {article.sections.map((section, index) => (
              <li key={section.heading}><a href={`#s${index + 1}`} className="hover:text-navy hover:underline">{section.heading}</a></li>
            ))}
          </ol>
        </nav>
        {article.sections.map((section, sectionIndex) => (
          <section key={section.heading} id={`s${sectionIndex + 1}`} className="mb-12 scroll-mt-28">
            <h2 className="font-display text-3xl text-navy">{section.heading}</h2>
            {section.blocks.map((block, index) => {
              if (block.type === "p") return <p key={index} className="mt-4 leading-8 text-muted">{block.text}</p>;
              if (block.type === "list")
                return (
                  <ul key={index} className="mt-4 list-disc space-y-3 ps-6 leading-8 text-muted">
                    {block.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                );
              if (block.type === "chart") return <BarChart key={index} label={block.label} suffix={block.suffix} items={block.items} />;
              if (block.type === "code")
                return (
                  <pre key={index} dir="auto" className="mt-6 whitespace-pre-wrap break-words rounded-2xl bg-navy p-5 text-sm leading-7 text-sand">
                    {block.lines.join("\n")}
                  </pre>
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
              <li key={source.href}><a href={source.href} rel={officialSource.test(source.href) ? "noopener" : "noopener nofollow"} className="underline">{source.label}</a></li>
            ))}
          </ul>
        </div>
      </Container>
    </>
  );
}
