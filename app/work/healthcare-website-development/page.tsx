import { HealthCaseStudy } from "@/components/work/HealthCaseStudy";
import { health, healthPath, healthKeywords } from "@/data/work-health";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: health.en.seoTitle,
  description: health.en.seoDescription,
  path: healthPath,
  keywords: healthKeywords.en,
});

export default function Page() {
  return <HealthCaseStudy lang="en" />;
}
