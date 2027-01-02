import type { Metadata } from "next";
import { pageKeywords } from "@/data/keywords";
import { absoluteUrl, siteConfig } from "@/lib/site";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

/** Google cuts long titles, so the brand suffix is left off when it does not fit. */
export function pageTitle(title: string) {
  return `${title} | ${siteConfig.name}`.length > 65 ? { absolute: title } : title;
}

export function createMetadata({
  title,
  description,
  path,
  keywords,
}: PageSeo): Metadata {
  const url = absoluteUrl(path);

  return {
    title: pageTitle(title),
    description,
    keywords: pageKeywords(path, "en", keywords),
    alternates: {
      canonical: url,
      languages: {
        en: url,
        "x-default": url,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — software development and IT services`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    foundingDate: "2024",
    url: siteConfig.url,
    sameAs: ["https://www.linkedin.com/company/earthscape-it-solutions/"],
    email: siteConfig.email,
    telephone: siteConfig.phones.map((phone) => phone.tel),
    logo: `${siteConfig.url}/logo.png`,
    image: `${siteConfig.url}/og.png`,
    description: siteConfig.description,
    address: siteConfig.offices.map((office) => ({
      "@type": "PostalAddress",
      name: office.name,
      streetAddress: office.streetAddress,
      addressLocality: office.city,
      postalCode: office.postalCode,
      addressCountry: "SA",
    })),
    areaServed: siteConfig.areaServed.map((name) => ({
      "@type": "Place",
      name,
    })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phones[0]?.tel,
      email: siteConfig.email,
      contactType: "sales",
      areaServed: "SA",
      availableLanguage: ["en", "ar"],
    },
    knowsAbout: [
      "Web development",
      "Mobile app development",
      "Custom software development",
      "ERP",
      "CRM",
      "Business process automation",
      "Business intelligence",
      "Data platforms",
      "API development",
      "Digital transformation",
      "IT consulting",
      "IT project management",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "en",
    description: siteConfig.description,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: siteConfig.areaServed.map((name) => ({
      "@type": "Place",
      name,
    })),
    serviceType: input.name,
    audience: {
      "@type": "BusinessAudience",
      geographicArea: {
        "@type": "Country",
        name: "Saudi Arabia",
      },
    },
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function itemListJsonLd(
  name: string,
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}
