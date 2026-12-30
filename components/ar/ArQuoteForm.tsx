"use client";

import type { FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { arServices } from "@/data/ar";
import { whatsappUrl } from "@/components/ar/ArBlocks";

const field = "mt-2 w-full rounded-xl border border-line bg-cream px-3 py-3 text-base text-ink outline-none ring-gold focus:ring-2";
const label = "block text-sm font-medium text-navy";

/** Opens WhatsApp with the details filled in; nothing is stored on the website. */
export function ArQuoteForm() {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      ["الاسم", "name"],
      ["الشركة", "company"],
      ["المدينة", "city"],
      ["الخدمة", "service"],
      ["تفاصيل المشروع", "message"],
    ].flatMap(([title, name]) => {
      const value = String(data.get(name) ?? "").trim();
      return value ? [`${title}: ${value}`] : [];
    });
    const text = ["السلام عليكم، أرغب في طلب عرض سعر.", ...lines].join("\n");
    window.location.href = `${whatsappUrl}?text=${encodeURIComponent(text)}`;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>الاسم الكامل<input name="name" required autoComplete="name" className={field} /></label>
        <label className={label}>الشركة<input name="company" autoComplete="organization" className={field} /></label>
      </div>
      <label className={label}>
        الخدمة المطلوبة
        <span className="relative block">
          <select name="service" defaultValue="" className={`${field} appearance-none pl-10`}>
            <option value="">اختر الخدمة</option>
            {arServices.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
            <option value="أكثر من خدمة">أكثر من خدمة</option>
            <option value="لست متأكداً بعد">لست متأكداً بعد</option>
          </select>
          <ChevronDown className="pointer-events-none absolute left-3.5 top-6 h-4 w-4 text-muted" aria-hidden="true" />
        </span>
      </label>
      <label className={label}>المدينة<input name="city" className={field} /></label>
      <label className={label}>
        تفاصيل المشروع
        <textarea name="message" required rows={5} placeholder="اذكر احتياج العمل والمدة المطلوبة وأي أنظمة تستخدمونها حالياً." className={field} />
      </label>
      <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-mid sm:w-auto">
        إرسال الطلب عبر واتساب
      </button>
      <p className="text-sm leading-6 text-muted">سيفتح واتساب برسالة جاهزة تحتوي على هذه التفاصيل، ويمكنك مراجعتها قبل الإرسال.</p>
    </form>
  );
}
