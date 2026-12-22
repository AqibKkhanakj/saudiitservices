import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Saudi IT Services home">
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold tracking-wide text-gold ring-1 ring-gold/40 ${light ? "bg-navy-mid" : "bg-navy"}`}>
        SI
      </span>
      <span className="leading-tight">
        <span className={`block text-sm font-semibold ${light ? "text-white" : "text-navy"}`}>
          Saudi IT Services
        </span>
        <span className={`block text-xs ${light ? "text-sand/70" : "text-muted"}`}>
          Software & digital systems
        </span>
      </span>
    </Link>
  );
}
