import { CaseStudy } from "@/components/work/CaseStudy";
import { work, workPath, workKeywords } from "@/data/work";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: work.en.seoTitle,
  description: work.en.seoDescription,
  path: workPath,
  keywords: workKeywords.en,
});

export default function Page() {
  return <CaseStudy lang="en" />;
}
