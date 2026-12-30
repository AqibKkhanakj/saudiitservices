"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { primaryNav } from "@/data/navigation";
import { ui } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArHeader } from "@/components/ar/ArHeader";
import { arServices } from "@/data/ar";
import { assetPath } from "@/lib/asset";
import { Logo } from "@/components/layout/Logo";

function isActivePath(pathname: string, href: string) {
  const current = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return current === href || current.startsWith(href);
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const copy = ui.en;

  if (/^\/ar(\/|$)/.test(pathname)) return <ArHeader pathname={pathname} />;

  const page = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const hasArabic =
    ["/", "/services/", "/about/", "/contact/", "/quote/", "/privacy/", "/terms/"].includes(page) ||
    page.startsWith("/work/") ||
    page.startsWith("/blog/") ||
    page.startsWith("/industries/") ||
    arServices.some((service) => page === `/services/${service.slug}/`);
  const arabicHref = assetPath(hasArabic ? `/ar${page}` : "/ar/");

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur-md">
      <Container className="flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <Logo compact />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-medium transition ${
                  active ? "text-[#c6a15b]" : "text-sand/85 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={arabicHref}
            lang="ar"
            hrefLang="ar"
            className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-sand/80 hover:text-white"
          >
            العربية
          </a>
          <Button href="/quote/">{copy.requestQuote}</Button>
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">{open ? copy.close : copy.menu}</span>
        </button>
      </Container>
      {open ? (
        <div id="mobile-nav" className="border-t border-white/10 bg-navy lg:hidden">
          <Container className="flex flex-col gap-3 py-4">
            {primaryNav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-3 py-2 text-base font-medium hover:bg-white/10 ${
                    active ? "text-[#c6a15b]" : "text-white"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <a href={arabicHref} lang="ar" hrefLang="ar" className="px-3 py-2 text-base font-medium text-white">العربية</a>
            <Button href="/quote/" className="mt-1">
              {copy.requestQuote}
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
