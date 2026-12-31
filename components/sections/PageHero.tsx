import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { assetPath } from "@/lib/asset";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
  photo,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  breadcrumbs: { name: string; href?: string }[];
  children?: ReactNode;
  /** Page slug. Shows public/home/bg-<slug>.webp behind the text. */
  photo?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {photo ? (
        <>
          {/* Decorative, so the alt text stays empty. */}
          <img src={assetPath(`/home/bg-${photo}.webp`)} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/35 rtl:bg-gradient-to-l" />
        </>
      ) : (
        <div className="pattern-grid absolute inset-0 opacity-70" />
      )}
      <Container className="relative py-12 sm:py-16">
        <Breadcrumbs items={breadcrumbs} light />
        {eyebrow ? (
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-4xl font-display text-4xl leading-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-sand/80 sm:text-lg">
          {description}
        </p>
        {children}
      </Container>
    </section>
  );
}
