import Link from "next/link";
import {
  Briefcase,
  Building2,
  Car,
  Factory,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  ShoppingBag,
  ShoppingCart,
  Truck,
  UtensilsCrossed,
  Zap,
  type LucideIcon,
} from "lucide-react";

/** Each industry gets its own drawing and colour, so no extra images are downloaded. */
const looks: Record<string, [LucideIcon, string]> = {
  retail: [ShoppingBag, "#1b4a8f"],
  logistics: [Truck, "#0b6b73"],
  healthcare: [HeartPulse, "#0f7a62"],
  hospitality: [Hotel, "#5a3f8c"],
  manufacturing: [Factory, "#7a4b1f"],
  "professional-services": [Briefcase, "#24527a"],
  "construction-real-estate": [Building2, "#6b5320"],
  education: [GraduationCap, "#2d3f91"],
  energy: [Zap, "#8a5a12"],
  "financial-services": [Landmark, "#14594f"],
  ecommerce: [ShoppingCart, "#7d3358"],
  "food-beverage": [UtensilsCrossed, "#8a3b2b"],
  automotive: [Car, "#374765"],
};

type Item = { slug: string; title: string; summary?: string };

export function IndustryGrid({ items, base }: { items: Item[]; base: string }) {
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => {
        const [Icon, color] = looks[item.slug] ?? [Briefcase, "#24527a"];
        return (
          <Link
            key={item.slug}
            href={`${base}${item.slug}/`}
            className={`relative flex min-h-40 flex-col justify-end overflow-hidden rounded-3xl p-6 text-white transition hover:-translate-y-1 hover:shadow-lg ${index === items.length - 1 && items.length % 3 === 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}
            style={{ background: `linear-gradient(135deg, #071526 15%, ${color})` }}
          >
            <Icon aria-hidden="true" strokeWidth={1.2} className="absolute -end-4 -top-4 h-32 w-32 opacity-20" />
            <Icon aria-hidden="true" className="mb-4 h-7 w-7 text-gold" />
            <h3 className="relative text-xl">{item.title}</h3>
            {item.summary ? <p className="relative mt-2 text-sm leading-6 text-white/85">{item.summary}</p> : null}
          </Link>
        );
      })}
    </div>
  );
}
