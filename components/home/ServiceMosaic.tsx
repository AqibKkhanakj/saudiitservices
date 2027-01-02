import Link from "next/link";
import type { ServiceIconName } from "@/data/services";
import { FillerCards } from "@/components/ui/FillerCards";
import { assetPath } from "@/lib/asset";

type Item = { slug: string; title: string; summary: string; icon: ServiceIconName };

/** Services with their own photo; the others use public/home/card-<slug>.webp. */
const photos: Record<string, string> = {
  "custom-software-development": "software",
  "web-development": "web",
  "mobile-app-development": "mobile",
  "erp-solutions": "erp",
  "crm-development": "crm",
  "business-intelligence": "bi",
};

/** All services as equal photo cards, three in each row on desktop. */
export function ServiceMosaic({ items, base, more }: { items: Item[]; base: string; more: string }) {
  const first = Object.keys(photos);
  const rank = (slug: string) => (first.includes(slug) ? first.indexOf(slug) : first.length);
  const ordered = [...items].sort((a, b) => rank(a.slug) - rank(b.slug));

  return (
    <div className="mt-10 grid auto-rows-[320px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {ordered.map((s, index) => (
        <Link
          key={s.slug}
          href={`${base}${s.slug}/`}
          className={`group relative overflow-hidden rounded-3xl bg-navy text-white ${index === ordered.length - 1 && ordered.length % 2 === 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
        >
          <img
            src={assetPath(`/home/${photos[s.slug] ?? `card-${s.slug}`}.webp`)}
            alt={s.title}
            width={800}
            height={500}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="home-shade absolute inset-0 flex flex-col justify-end p-6">
            <h3 className="text-xl">{s.title}</h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-white/85">{s.summary}</p>
            <span className="mt-3 text-sm font-semibold text-gold">{more}</span>
          </div>
        </Link>
      ))}
      <FillerCards count={ordered.length} ar={base.startsWith("/ar")} />
    </div>
  );
}
