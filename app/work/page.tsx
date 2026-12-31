import { WorkIndex } from "@/components/work/WorkIndex";
import { work, workKeywords } from "@/data/work";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: work.en.workSeoTitle,
  description: work.en.workSeoDescription,
  path: "/work/",
  keywords: workKeywords.en,
});

export default function Page() {
  return <WorkIndex lang="en" />;
}
