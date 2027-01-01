import { siteConfig } from "@/lib/site";

/** Google map of each office, loaded only when scrolled into view. */
export function OfficeMap({ titles, lang = "en", city }: { titles: string[]; lang?: "en" | "ar"; city?: string }) {
  const offices = siteConfig.offices.filter((office) => !city || office.city === city);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {offices.map((office, index) => (
        <figure key={office.city}>
          <iframe
            title={titles[index]}
            src={`https://www.google.com/maps?q=${encodeURIComponent(office.address)}&hl=${lang}&z=15&output=embed`}
            className="h-64 w-full rounded-3xl border border-line"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <figcaption className="mt-2 text-sm font-semibold text-navy">{titles[index]}</figcaption>
        </figure>
      ))}
    </div>
  );
}
