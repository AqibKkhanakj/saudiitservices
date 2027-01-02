import Link from "next/link";
import { arIndustries } from "@/data/ar-industries";
import { cities, cityServices, cityText } from "@/data/cities";
import { industries } from "@/data/industries";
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
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {cityServices.map((item) => (
              <li key={item.slug} className="rounded-3xl border border-line bg-white p-6">
                <Link href={`${base}/services/${item.slug}/`} className="font-semibold text-navy underline">{item[lang]}</Link>
                <p className="mt-2 leading-7 text-muted">{lang === "ar" ? item.arText : item.enText}</p>
              </li>
            ))}
            <li className="rounded-3xl border border-line bg-white p-6">
              <Link href={`${base}/zatca-e-invoicing/`} className="font-semibold text-navy underline">{s.zatca}</Link>
            </li>
          </ul>
        </Container>
      </section>
      <section className="py-12">
        <Container>
          <h2 className="font-display text-3xl text-navy">{s.industriesTitle}</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {cities[city].industries.map((slug) => (
              <li key={slug}>
                <Link href={`${base}/industries/${slug}/`} className="inline-block rounded-full border border-line bg-white px-5 py-3 font-semibold text-navy">
                  {(lang === "ar" ? arIndustries : industries).find((item) => item.slug === slug)?.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      {[[s.stepsTitle, s.steps] as const, [s.reasonsTitle, s.reasons] as const].map(([title, items]) => (
        <section key={title} className="py-12">
          <Container>
            <h2 className="font-display text-3xl text-navy">{title}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {items.map(([name, text]) => (
                <article key={name} className="rounded-3xl border border-line bg-white p-6">
                  <h3 className="text-lg font-semibold text-navy">{name}</h3>
                  <p className="mt-3 leading-7 text-muted">{text}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ))}
      <section className="py-12">
        <Container>
          <h2 className="font-display text-3xl text-navy">{t.areasTitle}</h2>
          <p className="mt-5 max-w-3xl leading-8 text-muted">{t.areas}</p>
          {cities[city].office ? (
            <>
              <h2 className="mt-12 mb-6 font-display text-3xl text-navy">{s.mapTitle}</h2>
              <OfficeMap titles={[t.h1, t.h1]} lang={lang} city={cities[city].office} />
            </>
          ) : null}
          <div className="mt-12">
            <FaqList faqs={[...t.faqs]} />
          </div>
        </Container>
      </section>
    </>
  );
}
