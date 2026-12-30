"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { arServices } from "@/data/ar";
import { siteConfig } from "@/lib/site";

const field = "mt-2 w-full rounded-xl border border-line bg-cream px-3 py-3 text-base text-ink outline-none ring-gold focus:ring-2";
const label = "block text-sm font-medium text-navy";

/** Emails the request through FormSubmit; the website itself stores nothing. */
export function ArQuoteForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.append("_subject", "Website quotation request (Arabic)");
    data.append("_template", "table");
    setStatus("sending");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(15000),
        body: data,
      });
      const result = (await response.json()) as { success?: boolean | string };
      if (!response.ok || String(result.success) !== "true") throw new Error("not sent");
      form.reset();
      setStatus("sent");
    } catch {
      // Service unavailable: hand the message to the visitor's own email app.
      const body = [...data.entries()]
        .filter(([key, value]) => !key.startsWith("_") && key !== "intent" && value)
        .map(([key, value]) => `${key}: ${value}`)
        .join("\n");
      window.location.assign(
        `mailto:${siteConfig.email}?subject=${encodeURIComponent("طلب عرض سعر")}&body=${encodeURIComponent(body)}`,
      );
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>الاسم الكامل<input name="name" required autoComplete="name" className={field} /></label>
        <label className={label}>الشركة<input name="company" autoComplete="organization" className={field} /></label>
        <label className={label}>البريد الإلكتروني<input name="email" type="email" required autoComplete="email" dir="ltr" className={field} /></label>
        <label className={label}>رقم الهاتف<input name="phone" type="tel" autoComplete="tel" dir="ltr" className={field} /></label>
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
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
      <button type="submit" disabled={status === "sending"} className="inline-flex w-full items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-mid disabled:opacity-70 sm:w-auto">
        {status === "sending" ? "جارٍ الإرسال..." : "إرسال الطلب"}
      </button>
      <p role="status" className={`text-sm ${status === "failed" ? "text-red-700" : "text-emerald-700"}`}>
        {status === "sent" ? "شكراً لكم، تم إرسال طلبكم." : null}
        {status === "failed" ? `يرجى الضغط على إرسال في تطبيق البريد، أو مراسلتنا على ${siteConfig.email}` : null}
      </p>
    </form>
  );
}
