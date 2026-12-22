"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { primaryNav } from "@/data/navigation";
import { ui } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const copy = ui.en;

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/90 backdrop-blur-md">
      <Container className="flex min-h-16 items-center justify-between gap-4 py-3">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/80 transition hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <span
            className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-muted"
            title={copy.arabicComingSoon}
          >
            EN
          </span>
          <Button href="/quote/">{copy.requestQuote}</Button>
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">{open ? copy.close : copy.menu}</span>
        </button>
      </Container>
      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-cream lg:hidden">
          <Container className="flex flex-col gap-3 py-4">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2 text-base font-medium text-navy hover:bg-sand"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <p className="px-3 text-xs text-muted">EN · {copy.arabicComingSoon}</p>
            <Button href="/quote/" className="mt-1">
              {copy.requestQuote}
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
