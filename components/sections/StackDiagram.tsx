import type { ServiceStackLayer } from "@/data/services";

export function StackDiagram({ layers }: { layers: ServiceStackLayer[] }) {
  return (
    <ol className="grid gap-4">
      {layers.map((layer, index) => (
        <li
          key={layer.name}
          className="rounded-3xl border border-line bg-white p-5"
        >
          <div className="flex items-start gap-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-navy text-sm font-semibold text-gold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-navy">{layer.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{layer.purpose}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {layer.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full bg-sand px-3 py-1 text-xs font-medium text-navy"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
