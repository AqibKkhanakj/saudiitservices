import { PhotoCard } from "@/components/ui/PhotoCard";
import Link from "next/link";
import type { ServiceIconName } from "@/data/services";
import { assetPath } from "@/lib/asset";

type Item = { slug: string; title: string; summary: string; icon: ServiceIconName };

/** Services shown as large photo cards. Every other service follows as a smaller photo card. */
const photos: [string, string][] = [
  ["custom-software-development", "software"],
  ["web-development", "web"],
  ["mobile-app-development", "mobile"],
  ["erp-solutions", "erp"],
  ["crm-development", "crm"],
  ["business-intelligence", "bi"],
];

export function ServiceMosaic({ items, base, more }: { items: Item[]; base: string; more: string }) {
  const featured = photos.flatMap(([slug, image]) => {
    const item = items.find((entry) => entry.slug === slug);
    return item ? [{ ...item, image }] : [];
  });
  const rest = items.filter((item) => !featured.some((entry) => entry.slug === item.slug));

  return (
    <>
      <div className="mt-10 grid auto-rows-[300px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((s, index) => (
          <Link
            key={s.slug}
            href={`${base}${s.slug}/`}
            className={`group relative overflow-hidden rounded-3xl bg-navy text-white ${index === 0 ? "sm:col-span-2 lg:row-span-2" : ""} ${index === featured.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
          >
            <img
              src={assetPath(`/home/${s.image}.webp`)}
              alt={s.title}
              width={800}
              height={500}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="home-shade absolute inset-0 flex flex-col justify-end p-6">
              <h3 className={index === 0 ? "text-2xl lg:text-4xl" : "text-xl"}>{s.title}</h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-white/85">{s.summary}</p>
              <span className="mt-3 text-sm font-semibold text-gold">{more}</span>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rest.map((s) => (
          <PhotoCard key={s.slug} href={`${base}${s.slug}/`} slug={s.slug}>
            <h3 className="text-xl leading-snug text-white">{s.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/85">{s.summary}</p>
          </PhotoCard>
        ))}
      </div>
    </>
  );
}
