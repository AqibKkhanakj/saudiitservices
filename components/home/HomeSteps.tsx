export function HomeSteps({ items }: { items: [string, string][] }) {
  return (
    <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([title, text], index) => (
        <li key={title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <span dir="ltr" className="home-badge inline-flex h-12 w-12 items-center justify-center rounded-xl font-bold text-white">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-5 text-xl text-white">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-sand/80">{text}</p>
        </li>
      ))}
    </ol>
  );
}
