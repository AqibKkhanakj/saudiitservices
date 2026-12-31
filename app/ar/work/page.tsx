import { WorkIndex } from "@/components/work/WorkIndex";
import { work } from "@/data/work";
import { createArMetadata } from "@/lib/seo-ar";

export const metadata = createArMetadata(work.ar.workSeoTitle, work.ar.workSeoDescription, "/work/");

export default function Page() {
  return <WorkIndex lang="ar" />;
}
