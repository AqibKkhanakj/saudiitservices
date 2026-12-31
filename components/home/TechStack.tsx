import { Cloud, Database, Globe, Smartphone } from "lucide-react";

const groups = [
  { en: "Web", icon: Globe, card: "from-sky-50", chip: "bg-sky-600", ar: "المواقع", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "GraphQL"] },
  { en: "Mobile apps", icon: Smartphone, card: "from-violet-50", chip: "bg-violet-600", ar: "تطبيقات الجوال", items: ["Flutter", "React Native", "Swift", "Kotlin", "iOS", "Android"] },
  { en: "Software and data", icon: Database, card: "from-emerald-50", chip: "bg-emerald-600", ar: "البرمجيات والبيانات", items: ["Python", ".NET", "PostgreSQL", "SQL Server", "REST APIs", "Power BI"] },
  { en: "Cloud and security", icon: Cloud, card: "from-amber-50", chip: "bg-amber-600", ar: "السحابة والأمان", items: ["Cloudflare", "Cloud hosting", "CI/CD", "OAuth", "TLS", "Monitoring"] },
];

export function TechStack({ lang }: { lang: "en" | "ar" }) {
  const ar = lang === "ar";
  return (
    <section className="py-14">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 className="text-3xl text-navy">{ar ? "التقنيات التي نستخدمها" : "Technologies we use"}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <div key={group.en} className={`rounded-2xl border border-line bg-gradient-to-br ${group.card} to-white p-5 shadow-sm`}>
              <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-white ${group.chip}`}>
                <group.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-semibold text-navy">{ar ? group.ar : group.en}</h3>
              <ul className="mt-4 flex flex-wrap gap-2" dir="ltr">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-navy">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
