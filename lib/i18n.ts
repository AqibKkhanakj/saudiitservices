export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeMeta: Record<
  Locale,
  { label: string; nativeLabel: string; dir: "ltr" | "rtl"; htmlLang: string }
> = {
  en: { label: "English", nativeLabel: "English", dir: "ltr", htmlLang: "en" },
  ar: { label: "Arabic", nativeLabel: "العربية", dir: "rtl", htmlLang: "ar" },
};

export const enabledLocales: Locale[] = ["en"];

export function isLocaleEnabled(locale: Locale): boolean {
  return enabledLocales.includes(locale);
}

export function getDirection(locale: Locale = defaultLocale): "ltr" | "rtl" {
  return localeMeta[locale].dir;
}

export const ui = {
  en: {
    skipToContent: "Skip to content",
    requestConsultation: "Request a consultation",
    requestQuote: "Request a quotation",
    viewServices: "Explore services",
    contactUs: "Contact us",
    language: "Language",
    arabicComingSoon: "Arabic coming soon",
    menu: "Menu",
    close: "Close",
  },
  ar: {
    skipToContent: "تخطي إلى المحتوى",
    requestConsultation: "اطلب استشارة",
    requestQuote: "اطلب عرض سعر",
    viewServices: "استكشف الخدمات",
    contactUs: "تواصل معنا",
    language: "اللغة",
    arabicComingSoon: "العربية قريباً",
    menu: "القائمة",
    close: "إغلاق",
  },
} as const;
