export const siteConfig = {
  name: "Earthscapes IT Solutions",
  legalName: "Earthscapes IT Solutions",
  shortName: "EarthscapeSaudiaITSolutions",
  tagline: "Software development and IT services",
  description:
    "Earthscapes IT Solutions is a Saudi-registered IT company providing web development, mobile apps, custom software, ERP, CRM, automation, analytics, API integration, and digital transformation consulting for organisations locally, across the region, and worldwide.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://earthscapesitsolutions.com",
  locale: "en_SA",
  language: "en",
  email: "info@earthscapesitsolutions.com",
  surveyEmail: "info@earthscapesurvey.com",
  // Public Web3Forms form ids (safe in client code). Every enquiry is sent to each one.
  web3formsKeys: [
    "83c681c8-21b0-4168-8d00-445681c8bc89", // info@earthscapesurvey.com
    "178c3e55-2230-4f6d-8952-7fbbab1d189d", // info@earthscapesitsolutions.com
  ],
  phones: [
    { display: "+966 56 853 2603", tel: "+966568532603" },
    { display: "+966 55 679 8661", tel: "+966556798661" },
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
  areaServed: [
    "Saudi Arabia",
    "Riyadh",
    "Jeddah",
    "Dammam",
    "Al Khobar",
    "Dhahran",
    "Jubail",
    "Makkah",
    "Madinah",
    "Yanbu",
    "Tabuk",
    "Abha",
    "GCC",
    "Worldwide",
  ],
  cities: [
    { en: "Riyadh", ar: "الرياض" },
    { en: "Jeddah", ar: "جدة" },
    { en: "Dammam", ar: "الدمام" },
    { en: "Al Khobar", ar: "الخبر" },
    { en: "Dhahran", ar: "الظهران" },
    { en: "Jubail", ar: "الجبيل" },
    { en: "Makkah", ar: "مكة المكرمة" },
    { en: "Madinah", ar: "المدينة المنورة" },
    { en: "Yanbu", ar: "ينبع" },
    { en: "Tabuk", ar: "تبوك" },
    { en: "Abha", ar: "أبها" },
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
