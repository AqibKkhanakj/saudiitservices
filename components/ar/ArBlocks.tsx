import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";

const phone = siteConfig.phones[0];
export const whatsappUrl = `https://wa.me/${phone.tel.replace("+", "")}`;

export function ArActions() {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <a href={whatsappUrl} className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy">تواصل عبر واتساب</a>
      <a href={`tel:${phone.tel}`} className="rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20">
        اتصل بنا <bdi dir="ltr">{phone.display}</bdi>
      </a>
    </div>
  );
}

export function ArCta() {
  return (
    <section className="border-t border-gold/30 bg-navy-mid py-16 text-white">
      <Container>
        <h2 className="text-3xl">ناقش مشروعك التقني القادم معنا</h2>
        <p className="mt-4 leading-8 text-sand/80">أخبرنا باحتياجك وأنظمتك الحالية والمدة المطلوبة، وسنوضح لك خطوة الاستشارة أو عرض السعر.</p>
        <ArActions />
      </Container>
    </section>
  );
}

export function ArCards({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <section className="py-14">
      <Container>
        <h2 className="text-3xl text-navy">{title}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map(([name, text]) => (
            <article key={name} className="rounded-3xl border border-line bg-white p-6">
              <h3 className="text-lg font-semibold text-navy">{name}</h3>
              <p className="mt-3 leading-7 text-muted">{text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
