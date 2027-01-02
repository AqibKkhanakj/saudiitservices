import type { Metadata } from "next";
import { pageTitle } from "@/lib/seo";
import { pageKeywords } from "@/data/keywords";
import { absoluteUrl, siteConfig } from "@/lib/site";

/** `path` is the English path; the Arabic page lives at /ar + path. */
export function createArMetadata(title: string, description: string, path: string, keywords?: string[]): Metadata {
  const url = absoluteUrl(`/ar${path}`);
  const en = absoluteUrl(path);
  return {
    title: pageTitle(title),
    description,
    keywords: pageKeywords(path, "ar", keywords),
    alternates: { canonical: url, languages: { ar: url, en, "x-default": en } },
    openGraph: {
      title, description, url, siteName: siteConfig.name, locale: "ar_SA", type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}
