export function OutcomeChart({
  bars,
}: {
  bars: { label: string; before: number; after: number }[];
}) {
  return (
    <div className="rounded-3xl border border-line bg-white p-6">
      <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-navy/30" />
          Typical pressure before a structured system
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-gold" />
          Typical pressure after the process is in use
        </span>
      </div>
      <ul className="mt-6 space-y-5">
        {bars.map((bar) => (
          <li key={bar.label}>
            <p className="text-sm font-semibold text-navy">{bar.label}</p>
            <div className="mt-2 space-y-1.5">
              <div className="h-2.5 overflow-hidden rounded-full bg-sand">
                <div
                  className="h-full rounded-full bg-navy/35"
                  style={{ width: `${bar.before}%` }}
                />
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-sand">
                <div
                  className="h-full rounded-full bg-gold"
                  style={{ width: `${bar.after}%` }}
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-xs leading-5 text-muted">
        These bars illustrate common operating pressure before and after a well-adopted
        system. They are planning examples, not guaranteed results for every organisation.
      </p>
    </div>
  );
}
