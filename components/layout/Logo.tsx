import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/asset";
import { siteConfig } from "@/lib/site";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className={
        compact
          ? "flex min-w-0 max-w-[calc(100vw-7.25rem)] items-center"
          : "inline-flex items-center"
      }
      aria-label={`${siteConfig.name} home`}
    >
      <Image
        src={assetPath("/logo.png")}
        alt={siteConfig.name}
        width={1017}
        height={317}
        className={
          compact
            ? "h-12 w-auto max-w-full object-contain object-left sm:h-14 lg:h-16"
            : "h-14 w-auto sm:h-16"
        }
        preload={compact}
      />
    </Link>
  );
}
