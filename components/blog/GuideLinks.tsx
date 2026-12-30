import Link from "next/link";
import { articlesAr, articlesEn, type Article } from "@/data/articles";
import { Container } from "@/components/ui/Container";

/** Cards linking to articles. Pass `services` to show only guides about those services. */
export function GuideLinks({ lang, title, services, exclude }: { lang: "en" | "ar"; title: string; services?: string[]; exclude?: string }) {
  const all: Article[] = lang === "ar" ? articlesAr : articlesEn;
  const guides = all.filter((a) => a.slug !== exclude && (!services || [a.service.slug, ...(a.alsoFor ?? [])].some((s) => services.includes(s))));
  if (guides.length === 0) return null;
  return (
    <section className="py-14">
      <Container>
        <h2 className="font-display text-3xl text-navy">{title}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {guides.map((a) => (
            <Link key={a.slug} href={`${lang === "ar" ? "/ar" : ""}/blog/${a.slug}/`} className="rounded-2xl border border-line bg-white p-5 hover:border-gold/50">
              <h3 className="font-semibold leading-7 text-navy">{a.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{a.description}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
