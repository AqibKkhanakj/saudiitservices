import { PhotoCard } from "@/components/ui/PhotoCard";
import { FillerCards } from "@/components/ui/FillerCards";
import { arServices } from "@/data/ar";

export function ArServiceGrid() {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {arServices.map((s) => (
        <PhotoCard key={s.slug} slug={s.slug} href={`/ar/services/${s.slug}/`}>
          <h3 className="text-xl font-semibold text-white">{s.title}</h3>
          <p className="mt-3 leading-7 text-white/85">{s.summary}</p>
        </PhotoCard>
      ))}
      <FillerCards count={arServices.length} ar />
    </div>
  );
}
