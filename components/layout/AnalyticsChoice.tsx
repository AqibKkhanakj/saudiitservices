"use client";

import { consentKey } from "@/lib/analytics";

/** Forgets the analytics choice, removes its cookies, and asks again. */
export function AnalyticsChoice({ label }: { label: string }) {
  function reset() {
    try {
      localStorage.removeItem(consentKey);
    } catch {}
    const domain = location.hostname.replace(/^www\./, "");
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.split("=")[0].trim();
      if (name.startsWith("_ga")) {
        document.cookie = `${name}=; Max-Age=0; path=/`;
        document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
      }
    }
    location.reload();
  }
  return (
    <button type="button" onClick={reset} className="font-semibold text-navy underline">
      {label}
    </button>
  );
}
