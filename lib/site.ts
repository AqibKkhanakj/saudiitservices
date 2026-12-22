export const siteConfig = {
  name: "Earthscape Digital",
  legalName: "Earthscape Digital",
  shortName: "EarthscapeDigital",
  tagline: "Software development and IT services",
  description:
    "Earthscape Digital is a Saudi-registered IT company providing web development, mobile apps, custom software, ERP, CRM, automation, analytics, and digital transformation consulting in Saudi Arabia, across the region, and worldwide.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://earthscapedigital.com",
  locale: "en_SA",
  language: "en",
  email: "hello@earthscapedigital.com",
  office: {
    city: "Al Khobar",
    country: "Saudi Arabia",
    label: "Al Khobar, Saudi Arabia",
  },
  areaServed: ["Saudi Arabia", "GCC", "Worldwide"],
} as const;

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withSlash =
    normalized === "/"
      ? "/"
      : normalized.endsWith("/")
        ? normalized
        : `${normalized}/`;
  return `${siteConfig.url}${withSlash === "/" ? "/" : withSlash}`;
}
