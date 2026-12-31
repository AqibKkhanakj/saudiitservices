import Image from "next/image";
import { work } from "@/data/work";
import { assetPath } from "@/lib/asset";
import type { Locale } from "@/lib/i18n";

const photos = {
  store: [1200, 900],
  shopper: [960, 880],
  products: [680, 460],
  orders: [680, 460],
  team: [680, 460],
} as const;

export type WorkPhoto = keyof typeof photos;

export function Photo({ name, alt, eager = false }: { name: WorkPhoto; alt: string; eager?: boolean }) {
  const [width, height] = photos[name];
  return (
    <Image
      src={assetPath(`/work/${name}.webp`)}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      className="block h-auto w-full rounded-3xl"
    />
  );
}

export function WorkPreview({ lang, eager = false }: { lang: Locale; eager?: boolean }) {
  return (
    <div className="relative w-full">
      <Photo name="store" alt={work[lang].photoAlts.store} eager={eager} />
      <Image
        src={assetPath(`/work/app-screen-${lang}.webp`)}
        alt={work[lang].imageAlt}
        width={540}
        height={1073}
        loading={eager ? "eager" : "lazy"}
        className="absolute start-[65.33%] top-[8.44%] h-auto w-[32.33%] border-[5px] border-navy shadow-2xl"
        style={{ borderRadius: "12% / 6%" }}
      />
    </div>
  );
}
