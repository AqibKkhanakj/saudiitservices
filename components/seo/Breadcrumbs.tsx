import Link from "next/link";

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: { name: string; href?: string }[];
  light?: boolean;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`text-sm ${light ? "text-sand/70" : "text-muted"}`}
    >
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.name}-${index}`} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className={light ? "hover:text-white" : "hover:text-navy"}
                >
                  {item.name}
                </Link>
              ) : (
                <span className={last ? (light ? "text-white" : "text-navy") : undefined}>
                  {item.name}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
