"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/components/ar/ArBlocks";

export function WhatsAppButton() {
  const arabic = /^\/ar(\/|$)/.test(usePathname());
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#0b7a43] px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#096337]"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {arabic ? "واتساب" : "WhatsApp"}
    </a>
  );
}
