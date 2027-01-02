import Link from "next/link";

/** Completes the last desktop row so that every row has three equal cards. */
export function FillerCards({ count, ar = false }: { count: number; ar?: boolean }) {
  const cards = ar
    ? [
        { href: "/ar/quote/", title: "اطلب عرض سعر", text: "أخبرنا بما تحتاج إليه ونرد بعرض واضح.", more: "اطلب الآن ←" },
        { href: "/ar/contact/", title: "غير متأكد من الخدمة المناسبة؟", text: "صف لنا المشكلة ونقترح الخطوة التالية.", more: "تواصل معنا ←" },
      ]
    : [
        { href: "/quote/", title: "Request a quotation", text: "Tell us what you need and we reply with a clear proposal.", more: "Request now →" },
        { href: "/contact/", title: "Not sure which service?", text: "Describe the problem and we suggest the next step.", more: "Talk to us →" },
      ];
  return (
    <>
      {cards.slice(0, (3 - (count % 3)) % 3).map((card) => (
        <Link key={card.href} href={card.href} className="hidden flex-col justify-end rounded-3xl bg-navy p-6 text-white lg:flex">
          <span className="text-xl font-semibold">{card.title}</span>
          <span className="mt-2 text-sm leading-6 text-white/85">{card.text}</span>
          <span className="mt-3 text-sm font-semibold text-gold">{card.more}</span>
        </Link>
      ))}
    </>
  );
}
