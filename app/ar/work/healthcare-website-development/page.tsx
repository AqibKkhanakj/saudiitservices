import { HealthCaseStudy } from "@/components/work/HealthCaseStudy";
import { health, healthPath, healthKeywords } from "@/data/work-health";
import { createArMetadata } from "@/lib/seo-ar";

export const metadata = createArMetadata(health.ar.seoTitle, health.ar.seoDescription, healthPath, healthKeywords.ar);

export default function Page() {
  return <HealthCaseStudy lang="ar" />;
}
