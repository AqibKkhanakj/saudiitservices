import { CaseStudy } from "@/components/work/CaseStudy";
import { work, workPath } from "@/data/work";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: work.en.seoTitle,
  description: work.en.seoDescription,
  path: workPath,
});

export default function Page() {
  return <CaseStudy lang="en" />;
}
