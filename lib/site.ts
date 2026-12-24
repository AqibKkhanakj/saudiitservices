export const siteConfig = {
  name: "Earthscape Saudia IT Solutions",
  legalName: "Earthscape Saudia IT Solutions",
  shortName: "EarthscapeSaudiaITSolutions",
  tagline: "Software development and IT services",
  description:
    "Earthscape Saudia IT Solutions is an IT company providing web development, mobile apps, custom software, ERP, CRM, automation, analytics, and digital transformation consulting in Saudi Arabia, across the region, and worldwide.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://earthscapesaudiaitsolutions.com",
  locale: "en_SA",
  language: "en",
  email: "info@earthscapesaudiaitsolutions.com",
  phones: [
    { display: "+966 55 679 8661", tel: "+966556798661" },
    { display: "+966 53 875 9468", tel: "+966538759468" },
    { display: "+966 58 288 4362", tel: "+966582884362" },
  ],
  offices: [
    {
      name: "Head Office – Riyadh",
      address:
        "Building 7812, Al Hawwari St, Al Malaz Dist., Riyadh 12831, Saudi Arabia",
      streetAddress: "Building 7812, Al Hawwari St, Al Malaz Dist.",
      city: "Riyadh",
      postalCode: "12831",
      country: "Saudi Arabia",
    },
    {
      name: "Eastern Province Operations Office – Al Khobar",
      address:
        "Building 3532, Twenty Eighth St, Ath Thuqbah Dist., Al Khobar 34625, Saudi Arabia",
      streetAddress: "Building 3532, Twenty Eighth St, Ath Thuqbah Dist.",
      city: "Al Khobar",
      postalCode: "34625",
      country: "Saudi Arabia",
    },
  ],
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
