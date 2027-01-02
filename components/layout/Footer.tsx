import Link from "next/link";
import { EnglishOnly } from "@/components/ar/EnglishOnly";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { assetPath } from "@/lib/asset";
import { footerNav } from "@/data/navigation";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ContactDetails } from "@/components/layout/ContactDetails";
import { Logo } from "@/components/layout/Logo";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

export function Footer() {
  return (
    <>
    <WhatsAppButton />
    <EnglishOnly><footer className="mt-auto bg-navy text-sand">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1fr_0.85fr_0.75fr_1.4fr]">
        <div className="lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-sand/75">
            IT company providing software development and IT
            services locally, across the region, and worldwide.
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
              <Link href="/services/" className="text-gold underline underline-offset-2 hover:text-white">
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
            <li>
              <Link href="/it-services-riyadh/" className="text-sand/75 hover:text-white">
                IT company in Riyadh
              </Link>
            </li>
            <li>
              <Link href="/it-services-al-khobar/" className="text-sand/75 hover:text-white">
                IT company in Al Khobar
              </Link>
            </li>
            <li>
              <Link href="/it-services-jeddah/" className="text-sand/75 hover:text-white">
                Software developers in Jeddah
              </Link>
            </li>
            <li>
              <Link href="/zatca-e-invoicing/" className="text-sand/75 hover:text-white">
                ZATCA e-invoicing
              </Link>
            </li>
            {footerNav.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sand/75 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Contact
          </h2>
          <div className="mt-4">
            <ContactDetails variant="footer" />
            <p className="mt-4 text-sm text-sand/75">
              Serving clients locally and worldwide
            </p>
          </div>
        </div>
      </Container>
      <Container className="pb-8 text-sm">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
          Industries we serve
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {industries.map((industry) => (
            <li key={industry.slug}>
              <Link href={`/industries/${industry.slug}/`} className="text-sand/75 hover:text-white">
                {industry.title}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sand/75">
          Follow us on{" "}
          <a href="https://www.linkedin.com/company/earthscape-it-solutions/" target="_blank" rel="noopener" className="text-gold underline underline-offset-2 hover:text-white">
            LinkedIn
          </a>
        </p>
        <p className="mt-2 text-sand/75">
          Our survey company:{" "}
          <a href="https://www.earthscapesurvey.com/" target="_blank" rel="noopener" className="text-gold underline underline-offset-2 hover:text-white">
            Earthscape Surveys – GPR, geophysical and land surveying
          </a>
        </p>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs text-sand/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p><a href={assetPath("/ar/")} lang="ar" hrefLang="ar" className="hover:text-white">الموقع بالعربية</a></p>
        </Container>
      </div>
    </footer></EnglishOnly>
    </>
  );
}
