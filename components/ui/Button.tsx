import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary:
    "bg-gold text-navy hover:bg-gold-deep hover:text-white focus-visible:outline-gold",
  secondary:
    "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15 focus-visible:outline-white",
  outline:
    "bg-transparent text-navy ring-1 ring-navy/15 hover:bg-sand focus-visible:outline-navy",
  dark: "bg-navy text-white hover:bg-navy-mid focus-visible:outline-navy",
} as const;

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
