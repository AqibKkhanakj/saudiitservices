export const siteConfig = {
  name: "Saudi IT Services",
  legalName: "Saudi IT Services",
  shortName: "SaudiITServices",
  tagline: "Software, systems, and digital transformation for Saudi businesses",
  description:
    "Saudi IT Services is an IT company serving Saudi Arabia and the GCC with web development, mobile apps, custom software, ERP, CRM, automation, analytics, and digital transformation consulting.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://saudiitservices.com",
  locale: "en_SA",
  language: "en",
  email: "hello@saudiitservices.com",
  areaServed: [
    "Saudi Arabia",
    "Riyadh",
    "Jeddah",
    "Dammam",
    "Al Khobar",
    "Dhahran",
    "Makkah",
    "Madinah",
    "Jubail",
    "United Arab Emirates",
    "Qatar",
    "Kuwait",
    "Bahrain",
    "Oman",
  ],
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
