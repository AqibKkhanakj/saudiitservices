"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export function EnglishOnly({ children }: { children: ReactNode }) {
  return /^\/ar(\/|$)/.test(usePathname()) ? null : children;
}
