import Link from "next/link";
import { services } from "@/data/services";
import { footerNav } from "@/data/navigation";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy text-sand">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-sand/75">
            A Saudi-registered IT company providing software development and IT
            services in the Kingdom, across the region, and worldwide.
            Consultations, quotations, and project enquiries are welcome.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Services
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {services.slice(0, 7).map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}/`} className="text-sand/75 hover:text-white">
                  {service.shortTitle}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services/" className="text-gold hover:text-white">
                All services
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Company
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {footerNav.company.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sand/75 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/industries/" className="text-sand/75 hover:text-white">
                Industries
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Contact
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-sand/75">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
            <li>{siteConfig.office.label}</li>
            <li>Serving clients in Saudi Arabia and worldwide</li>
          </ul>
          <ul className="mt-6 space-y-2 text-sm">
            {footerNav.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sand/75 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs text-sand/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>English. Arabic and right-to-left layouts are ready to be added.</p>
        </Container>
      </div>
    </footer>
  );
}
