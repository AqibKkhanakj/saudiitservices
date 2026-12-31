import Image from "next/image";
import { work } from "@/data/work";
import { workGraphics, type WorkGraphic } from "@/data/work-graphics";
import { assetPath } from "@/lib/asset";
import type { Locale } from "@/lib/i18n";

/** The markup comes from our own static file, never from user input. */
export function Graphic({ lang, name }: { lang: Locale; name: WorkGraphic }) {
  return (
    <div
      className="[&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
      dangerouslySetInnerHTML={{ __html: workGraphics[lang][name] }}
    />
  );
}

export function WorkPreview({ lang, eager = false }: { lang: Locale; eager?: boolean }) {
  return (
    <div className="relative w-full">
      <Graphic lang={lang} name="dashboard" />
      <Image
        src={assetPath(`/work/app-home-${lang}.webp`)}
        alt={work[lang].imageAlt}
        width={540}
        height={1073}
        loading={eager ? "eager" : "lazy"}
        className="absolute start-[65.33%] top-[8.44%] h-auto w-[32.33%]"
        style={{ borderRadius: "12% / 6%" }}
      />
    </div>
  );
}
