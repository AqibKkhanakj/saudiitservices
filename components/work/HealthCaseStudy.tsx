import Link from "next/link";
import Image from "next/image";
import { Building2, Globe, Users } from "lucide-react";
import { whatsappUrl } from "@/components/ar/ArBlocks";
import { FaqList } from "@/components/sections/FaqList";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { HealthPreview } from "@/components/work/HealthPreview";
import { health, healthPath } from "@/data/work-health";
import { work } from "@/data/work";
import { assetPath } from "@/lib/asset";
import type { Locale } from "@/lib/i18n";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

const h2 = "font-display text-3xl leading-tight sm:text-4xl";
const flowIcons = [Users, Globe, Building2];
const shots = [["checkup", "checkupAlt"], ["screens", "screensAlt"], ["build", "buildAlt"]] as const;
const links = ["/services/web-development/", "/industries/healthcare/", "/services/custom-software-development/", "/contact/"];

export function HealthCaseStudy({ lang }: { lang: Locale }) {
  const copy = health[lang];
  const names = work[lang];
  const root = lang === "ar" ? "/ar" : "";
  const path = `${root}${healthPath}`;
  const faqs = copy.faqs.map(([question, answer]) => ({ question, answer }));
  const author = { "@type": "Organization", name: siteConfig.name, url: siteConfig.url };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: names.home, path: `${root}/` },
            { name: names.workTitle, path: `${root}/work/` },
            { name: copy.cardTitle, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: copy.title,
            description: copy.seoDescription,
            image: `${siteConfig.url}/work/health-main.webp`,
            datePublished: "2027-01-01",
            inLanguage: lang,
            mainEntityOfPage: absoluteUrl(path),
            author,
            publisher: author,
          },
          faqJsonLd(faqs),
        ]}
      />

      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pattern-grid absolute inset-0 opacity-70" />
        <Container className="relative pt-8 pb-16 lg:pb-20">
          <Breadcrumbs
            light
            items={[
              { name: names.home, href: `${root}/` },
              { name: names.workTitle, href: `${root}/work/` },
              { name: copy.cardTitle },
            ]}
          />
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold text-gold">{copy.eyebrow}</p>
              <h1 className="mt-4 text-balance font-display text-4xl leading-tight sm:text-5xl">{copy.title}</h1>
              <p className="mt-6 text-lg leading-8 text-sand/80">{copy.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#built" className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy hover:bg-gold-deep hover:text-white">
                  {copy.seeWork}
                </a>
                <a href={whatsappUrl} className="rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/15">
                  {copy.whatsapp}
                </a>
              </div>
            </div>
            <div>
              <HealthPreview lang={lang} eager />
              <p className="mt-3 text-xs leading-5 text-sand/70">{copy.imageNote}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <dl className="grid gap-6 border-b border-line pb-10 sm:grid-cols-2 lg:grid-cols-4">
            {copy.facts.map(([name, value]) => (
              <div key={name}>
                <dt className="text-sm text-muted">{name}</dt>
                <dd className="mt-1 font-semibold text-navy">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 grid gap-x-16 gap-y-5 lg:grid-cols-[0.9fr_1.1fr]">
            <h2 className={`${h2} text-navy`}>{copy.needTitle}</h2>
            <p className="text-lg leading-8 text-muted">{copy.need}</p>
          </div>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {copy.flow.map(([name, text], index) => {
              const Icon = flowIcons[index];
              const middle = index === 1;
              return (
                <li key={name} className={`rounded-3xl border p-6 ${middle ? "border-navy bg-navy text-white" : "border-line bg-white"}`}>
                  <Icon aria-hidden="true" className={`h-9 w-9 ${middle ? "text-gold" : "text-navy"}`} strokeWidth={1.6} />
                  <h3 className={`mt-5 text-xl font-semibold ${middle ? "text-white" : "text-navy"}`}>{name}</h3>
                  <p className={`mt-2 leading-7 ${middle ? "text-sand/80" : "text-muted"}`}>{text}</p>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <section id="built" className="scroll-mt-20 bg-navy py-16 text-white sm:py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Image src={assetPath("/work/health-visit.webp")} alt={copy.visitAlt} width={960} height={880} className="block h-auto w-full rounded-3xl" />
            <div>
              <h2 className={h2}>{copy.solTitle}</h2>
              <p className="mt-4 text-lg leading-8 text-sand/80">{copy.sol}</p>
              <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
                {copy.solItems.map((item) => (
                  <li key={item} className="py-3.5">{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <h2 className={`${h2} mt-20`}>{copy.shotsTitle}</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {shots.map(([name, altKey], index) => (
              <figure key={name}>
                <Image src={assetPath(`/work/health-${name}.webp`)} alt={copy[altKey]} width={680} height={460} className="block h-auto w-full rounded-3xl" />
                <figcaption className="mt-3 text-sm leading-6 text-sand/85">{copy.captions[index]}</figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-navy-mid p-7 sm:p-10">
            <h2 className="font-display text-2xl leading-tight sm:text-3xl">{copy.journeyTitle}</h2>
            <ol className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {copy.journey.map(([name, text]) => (
                <li key={name} className="border-t-2 border-gold pt-4">
                  <h3 className="text-lg font-semibold">{name}</h3>
                  <p className="mt-1 leading-7 text-sand/80">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="bg-navy py-16 text-white sm:py-20">
        <Container>
          <h2 className={`${h2}`}>{copy.hardTitle}</h2>
          <div className="mt-7">
            {copy.hard.map(([name, problem, answer]) => (
              <div key={name} className="grid gap-x-12 gap-y-4 border-t border-white/15 py-7 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <h3 className="text-lg font-semibold">{name}</h3>
                  <p className="mt-1 leading-7 text-sand/75">{problem}</p>
                </div>
                <div>
                  <p className="font-semibold text-gold">{copy.hardLabel}</p>
                  <p className="mt-1 leading-7">{answer}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <h2 className={`${h2} text-navy`}>{copy.processTitle}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">{copy.process}</p>
          <ol className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {copy.steps.map(([name, text], index) => (
              <li key={name}>
                <p aria-hidden="true" className="font-display text-3xl font-semibold text-gold-deep">{index + 1}</p>
                <h3 className="mt-1 text-xl font-semibold text-navy">{name}</h3>
                <p className="mt-2 leading-7 text-muted">{text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-x-16 gap-y-12 border-t border-line pt-12 lg:grid-cols-2">
            <div>
              <h2 className={`${h2} text-navy`}>{copy.builtTitle}</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {copy.built.map((item) => (
                  <li key={item} className="py-3 text-navy">{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={`${h2} text-navy`}>{copy.resultTitle}</h2>
              <p className="mt-4 text-lg leading-8 text-muted">{copy.resultIntro}</p>
              <ul className="mt-6 space-y-4">
                {copy.results.map((item) => (
                  <li key={item} className="border-s-2 border-gold ps-4 leading-7 text-navy">{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <h2 className={`${h2} mt-16 text-navy`}>{copy.servicesTitle}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {copy.services.map(([name, text], index) => (
              <Link
                key={name}
                href={`${root}${links[index]}`}
                className="rounded-2xl border border-line bg-white p-5 hover:border-gold/50"
              >
                <h3 className="font-semibold text-navy underline decoration-gold underline-offset-4">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </Link>
            ))}
          </div>

          <h2 className={`${h2} mt-16 text-navy`}>{copy.faqTitle}</h2>
          <FaqList faqs={faqs} />
        </Container>
      </section>

      <section className="border-t border-gold/30 bg-navy-mid py-16 text-white">
        <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className={h2}>{copy.ctaTitle}</h2>
            <p className="mt-4 leading-7 text-sand/80">{copy.cta}</p>
          </div>
          <a href={whatsappUrl} className="rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-navy hover:bg-gold-deep hover:text-white">
            {copy.whatsapp}
          </a>
        </Container>
      </section>
    </>
  );
}
