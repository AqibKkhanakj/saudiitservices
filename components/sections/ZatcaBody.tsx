import Link from "next/link";
import { zatca, zatcaArticle } from "@/data/zatca";
import { FaqList } from "@/components/sections/FaqList";
import { Container } from "@/components/ui/Container";

function Cards({ title, items }: { title: string; items: string[][] }) {
  return (
    <section className="py-12">
      <Container>
        <h2 className="font-display text-3xl text-navy">{title}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map(([name, text]) => (
            <article key={name} className="rounded-3xl border border-line bg-white p-6">
              <h3 className="text-lg font-semibold text-navy">{name}</h3>
              <p className="mt-3 leading-7 text-muted">{text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ZatcaBody({ lang }: { lang: "en" | "ar" }) {
  const t = zatca[lang];
  const guide = `${lang === "ar" ? "/ar" : ""}/blog/${zatcaArticle}/`;
  return (
    <>
      <Cards title={t.servicesTitle} items={t.services} />
      <Cards title={t.stepsTitle} items={t.steps} />
      <section className="pb-16">
        <Container>
          <h2 className="font-display text-3xl text-navy">{t.faqTitle}</h2>
          <FaqList faqs={t.faqs} />
          <p className="mt-8 max-w-3xl leading-7 text-muted">{t.note}</p>
          <p className="mt-4">
            <Link href={guide} className="font-semibold text-navy underline">{t.guide}</Link>
          </p>
        </Container>
      </section>
    </>
  );
}
