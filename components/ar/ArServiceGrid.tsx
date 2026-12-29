import Link from "next/link";
import { arServices } from "@/data/ar";
import { ServiceIcon } from "@/components/icons/ServiceIcon";

export function ArServiceGrid() {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {arServices.map((s) => (
        <Link key={s.slug} href={`/ar/services/${s.slug}/`} className="rounded-3xl border border-line bg-white p-6 shadow-sm hover:border-gold/50">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sand text-navy"><ServiceIcon name={s.icon} /></span>
          <h3 className="mt-5 text-xl font-semibold text-navy">{s.title}</h3>
          <p className="mt-3 leading-7 text-muted">{s.summary}</p>
        </Link>
      ))}
    </div>
  );
}
