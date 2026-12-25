export function FaqList({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className="mt-8 space-y-4">
      {faqs.map((faq) => (
        <details key={faq.question} className="rounded-2xl border border-line bg-white p-5">
          <summary className="cursor-pointer font-semibold text-navy">{faq.question}</summary>
          <p className="mt-3 text-sm leading-6 text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
