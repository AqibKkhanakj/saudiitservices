import Link from "next/link";
import { cities, cityServices, cityText } from "@/data/cities";
import { FaqList } from "@/components/sections/FaqList";
import { OfficeMap } from "@/components/sections/OfficeMap";
import { Container } from "@/components/ui/Container";

export function CityBody({ city, lang }: { city: keyof typeof cities; lang: "en" | "ar" }) {
  const t = cities[city][lang];
  const s = cityText[lang];
  const base = lang === "ar" ? "/ar" : "";
  return (
    <>
      <section className="py-12">
        <Container>
          <h2 className="font-display text-3xl text-navy">{t.whyTitle}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {t.why.map(([name, text]) => (
              <article key={name} className="rounded-3xl border border-line bg-white p-6">
                <h3 className="text-lg font-semibold text-navy">{name}</h3>
                <p className="mt-3 leading-7 text-muted">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-12">
        <Container>
          <h2 className="font-display text-3xl text-navy">{s.servicesTitle}</h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {cityServices.map((item) => (
              <li key={item.slug}>
                <Link href={`${base}/services/${item.slug}/`} className="font-semibold text-navy underline">{item[lang]}</Link>
              </li>
            ))}
            <li>
              <Link href={`${base}/zatca-e-invoicing/`} className="font-semibold text-navy underline">{s.zatca}</Link>
            </li>
          </ul>
        </Container>
      </section>
      <section className="py-12">
        <Container>
          <h2 className="font-display text-3xl text-navy">{t.areasTitle}</h2>
          <p className="mt-5 max-w-3xl leading-8 text-muted">{t.areas}</p>
          <h2 className="mt-12 mb-6 font-display text-3xl text-navy">{s.mapTitle}</h2>
          <OfficeMap titles={[t.h1, t.h1]} lang={lang} city={cities[city].office} />
          <div className="mt-12">
            <FaqList faqs={[...t.faqs]} />
          </div>
        </Container>
      </section>
    </>
  );
}
