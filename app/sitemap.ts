import type { MetadataRoute } from "next";
import { articlesEn } from "@/data/articles";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { workPath } from "@/data/work";
import { healthPath } from "@/data/work-health";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2027-01-02");

  const articleDates = new Map(articlesEn.map((article) => [`/blog/${article.slug}/`, new Date(article.published)]));

  const staticRoutes = [
    "/",
    "/about/",
    "/services/",
    "/industries/",
    "/work/",
    workPath,
    healthPath,
    "/blog/",
    "/zatca-e-invoicing/",
    "/it-services-riyadh/",
    "/it-services-al-khobar/",
    "/it-services-jeddah/",
    ...articlesEn.map((article) => `/blog/${article.slug}/`),
    "/contact/",
    "/quote/",
    "/privacy/",
    "/terms/",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: absoluteUrl(path),
      lastModified: articleDates.get(path) ?? lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: absoluteUrl(`/services/${service.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...industries.map((industry) => ({
      url: absoluteUrl(`/industries/${industry.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
