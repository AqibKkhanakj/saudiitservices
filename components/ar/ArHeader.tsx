import Image from "next/image";
import { assetPath } from "@/lib/asset";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";

const nav = [
  ["/ar/", "الرئيسية"],
  ["/ar/services/", "الخدمات"],
  ["/ar/work/", "أعمالنا"],
  ["/ar/industries/", "القطاعات"],
  ["/ar/blog/", "المقالات"],
  ["/ar/about/", "من نحن"],
  ["/ar/contact/", "تواصل معنا"],
];

// Plain <a> tags are deliberate: a full load applies the right lang/dir on <html>.
export function ArHeader({ pathname }: { pathname: string }) {
  const english = pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur-md">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
        <a href={assetPath("/ar/")} aria-label={siteConfig.name}>
          <Image src={assetPath("/logo.png")} alt={siteConfig.name} width={1017} height={317} className="h-12 w-auto" />
        </a>
        <a href={assetPath(english)} lang="en" hrefLang="en" className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white sm:order-last">
          English
        </a>
        <nav aria-label="القائمة الرئيسية" className="flex w-full flex-wrap gap-x-5 sm:w-auto">
          {nav.map(([href, label]) => (
            <a key={href} href={assetPath(href)} className="py-2 text-sm font-medium text-sand hover:text-white">{label}</a>
          ))}
        </nav>
      </Container>
    </header>
  );
}
