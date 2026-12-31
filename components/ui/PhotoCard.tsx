import Link from "next/link";
import type { ReactNode } from "react";
import { assetPath } from "@/lib/asset";

/** A link card with public/home/card-<slug>.webp behind its text. */
export function PhotoCard({ href, slug, children }: { href: string; slug: string; children: ReactNode }) {
  return (
    <Link href={href} className="group relative flex min-h-[370px] flex-col justify-end overflow-hidden rounded-3xl bg-navy p-6 text-white">
      {/* Decorative, so the alt text stays empty. */}
      <img src={assetPath(`/home/card-${slug}.webp`)} alt="" width={640} height={440} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy from-25% via-navy/75 via-60% to-navy/0" />
      <div className="relative">{children}</div>
    </Link>
  );
}
