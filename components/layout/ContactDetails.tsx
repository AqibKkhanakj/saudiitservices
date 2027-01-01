import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function ContactDetails({
  variant = "page",
}: {
  variant?: "page" | "footer";
}) {
  const isFooter = variant === "footer";
  const bodyClass = isFooter ? "text-sand/75" : "text-muted";
  const titleClass = isFooter ? "font-medium text-sand" : "font-semibold text-navy";
  const linkClass = isFooter
    ? "hover:text-white"
    : "font-semibold text-navy hover:text-navy/80";
  const iconClass = isFooter ? "mt-0.5 h-4 w-4 shrink-0 text-gold" : "mt-0.5 h-4 w-4 shrink-0 text-gold";

  return (
    <div className={`space-y-4 text-sm leading-6 ${bodyClass}`}>
      {siteConfig.offices.map((office) => (
        <div key={office.name} className="flex gap-2.5">
          <MapPin className={iconClass} aria-hidden="true" />
          <div>
            <p className={titleClass}>{office.name}</p>
            <p>{office.address}</p>
          </div>
        </div>
      ))}
      <div className="flex gap-2.5">
        <Phone className={iconClass} aria-hidden="true" />
        <ul className="space-y-1">
          {siteConfig.phones.map((phone) => (
            <li key={phone.tel}>
              <a href={`tel:${phone.tel}`} className={linkClass}>
                {phone.display}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex gap-2.5">
        <Mail className={iconClass} aria-hidden="true" />
        <ul className="space-y-1 break-all">
          {[siteConfig.email, siteConfig.surveyEmail].map((email) => (
            <li key={email}>
              <a href={`mailto:${email}`} className={linkClass}>
                {email}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
