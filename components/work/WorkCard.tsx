import Link from "next/link";
import { WorkPreview } from "@/components/work/WorkGraphics";
import { HealthPreview } from "@/components/work/HealthPreview";
import { health, healthPath } from "@/data/work-health";
import { work, workPath } from "@/data/work";
import type { Locale } from "@/lib/i18n";

export function WorkCard({ lang }: { lang: Locale }) {
  const copy = work[lang];
  return (
    <article className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-sm lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex items-center bg-navy-soft p-6 sm:p-10">
        <WorkPreview lang={lang} />
      </div>
      <div className="flex flex-col items-start justify-center gap-4 p-7 sm:p-10">
        <h3 className="font-display text-3xl leading-tight text-navy">{copy.cardTitle}</h3>
        <p className="leading-7 text-muted">{copy.card}</p>
        <p className="text-sm font-semibold text-navy">{copy.cardTags}</p>
        <Link
          href={lang === "ar" ? `/ar${workPath}` : workPath}
          className="mt-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-mid"
        >
          {copy.cardLink}
          <span className="sr-only">: {copy.cardTitle}</span>
        </Link>
      </div>
    </article>
  );
}

export function HealthCard({ lang }: { lang: Locale }) {
  const copy = health[lang];
  return (
    <article className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-sm lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex items-center bg-navy-soft p-6 sm:p-10">
        <HealthPreview lang={lang} />
      </div>
      <div className="flex flex-col items-start justify-center gap-4 p-7 sm:p-10">
        <h3 className="font-display text-3xl leading-tight text-navy">{copy.cardTitle}</h3>
        <p className="leading-7 text-muted">{copy.workCard}</p>
        <p className="text-sm font-semibold text-navy">{copy.cardTags}</p>
        <Link href={lang === "ar" ? `/ar${healthPath}` : healthPath} className="mt-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-mid">
          {copy.cardLink}
          <span className="sr-only">: {copy.cardTitle}</span>
        </Link>
      </div>
    </article>
  );
}

export function WorkSection({ lang }: { lang: Locale }) {
  const copy = work[lang];
  return (
    <section className="bg-sand/70 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 className="font-display text-3xl leading-tight text-navy sm:text-4xl">{copy.workTitle}</h2>
        <p className="mt-4 max-w-3xl leading-7 text-muted">{copy.workIntro}</p>
        <div className="mt-10">
          <WorkCard lang={lang} />
          <div className="mt-8">
            <HealthCard lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Short link shown on the service pages this project used. */
export function WorkLink({ lang }: { lang: Locale }) {
  const copy = work[lang];
  return (
    <section className="pb-16">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 className="font-display text-3xl leading-tight text-navy sm:text-4xl">{copy.workTitle}</h2>
        <Link
          href={lang === "ar" ? `/ar${workPath}` : workPath}
          className="mt-6 block rounded-3xl border border-line bg-white p-6 hover:border-gold/50"
        >
          <h3 className="text-lg font-semibold text-navy">{copy.cardTitle}</h3>
          <p className="mt-2 max-w-3xl leading-7 text-muted">{copy.card}</p>
          <span className="mt-3 inline-block text-sm font-semibold text-navy underline">{copy.cardLink}</span>
        </Link>
      </div>
    </section>
  );
}
