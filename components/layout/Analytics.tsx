"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { consentKey, startAnalytics, track } from "@/lib/analytics";
import { assetPath } from "@/lib/asset";

const copy = {
  en: { text: "May we use Google Analytics cookies to count visits and enquiries?", yes: "Accept", no: "Decline", more: "Privacy policy" },
  ar: { text: "هل تسمح لنا باستخدام ملفات تعريف الارتباط من Google Analytics لقياس الزيارات والاستفسارات؟", yes: "موافق", no: "رفض", more: "سياسة الخصوصية" },
};

export function Analytics() {
  const arabic = /^\/ar(\/|$)/.test(usePathname());
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    let choice: string | null = null;
    try {
      choice = localStorage.getItem(consentKey);
    } catch {}
    if (choice === "yes") startAnalytics();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    else if (choice !== "no") setAsk(true);

    function onClick(event: MouseEvent) {
      const href = (event.target as Element).closest?.("a")?.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) track("whatsapp_click");
      else if (href.startsWith("tel:")) track("phone_click");
      else if (href.startsWith("mailto:")) track("email_click");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!ask) return null;

  function choose(value: "yes" | "no") {
    try {
      localStorage.setItem(consentKey, value);
    } catch {}
    if (value === "yes") startAnalytics();
    setAsk(false);
  }

  const t = copy[arabic ? "ar" : "en"];
  return (
    <div
      role="region"
      aria-label={t.more}
      dir={arabic ? "rtl" : "ltr"}
      className="fixed inset-x-3 bottom-20 z-50 rounded-2xl border border-line bg-white p-4 text-sm text-ink shadow-xl sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-sm"
    >
      <p className="leading-6">
        {t.text}{" "}
        <a className="font-semibold text-navy underline" href={assetPath(arabic ? "/ar/privacy/" : "/privacy/")}>{t.more}</a>
      </p>
      <div className="mt-3 flex gap-3">
        <button type="button" onClick={() => choose("yes")} className="rounded-full bg-navy px-5 py-2 font-semibold text-white">{t.yes}</button>
        <button type="button" onClick={() => choose("no")} className="rounded-full border border-navy px-5 py-2 font-semibold text-navy">{t.no}</button>
      </div>
    </div>
  );
}
