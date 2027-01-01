import Image from "next/image";
import { health } from "@/data/work-health";
import { assetPath } from "@/lib/asset";
import type { Locale } from "@/lib/i18n";

export function HealthPreview({ lang, eager = false }: { lang: Locale; eager?: boolean }) {
  const loading = eager ? "eager" : "lazy";
  return (
    <div className="relative w-full">
      <Image src={assetPath("/work/health-main.webp")} alt={health[lang].mainAlt} width={1200} height={900} loading={loading} className="block h-auto w-full rounded-3xl" />
      <Image
        src={assetPath(`/work/health-screen-${lang}.webp`)}
        alt={health[lang].screenAlt}
        width={540}
        height={1073}
        loading={loading}
        className="absolute end-[3%] top-[8.44%] h-auto w-[30%] border-[5px] border-navy shadow-2xl"
        style={{ borderRadius: "12% / 6%" }}
      />
    </div>
  );
}
