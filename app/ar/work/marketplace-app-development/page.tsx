import { CaseStudy } from "@/components/work/CaseStudy";
import { work, workPath } from "@/data/work";
import { createArMetadata } from "@/lib/seo-ar";

export const metadata = createArMetadata(work.ar.seoTitle, work.ar.seoDescription, workPath);

export default function Page() {
  return <CaseStudy lang="ar" />;
}
