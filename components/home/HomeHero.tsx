import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { assetPath } from "@/lib/asset";

export function HomeHero({
  imageAlt,
  chips,
  children,
}: {
  imageAlt: string;
  chips: [string, string][];
  children: ReactNode;
}) {
  return (
    <section className="home-hero relative overflow-hidden text-white">
      <Container className="relative grid items-center gap-12 pt-6 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:pt-10 lg:pb-24">
        <div className="reveal">{children}</div>
        <div className="reveal relative">
          <img
            src={assetPath("/home/bi.webp")}
            alt={imageAlt}
            width={800}
            height={500}
            className="h-72 w-full rounded-[28px] border border-white/15 object-cover shadow-2xl sm:h-[420px]"
          />
          {chips.map(([title, text], index) => (
            <div
              key={title}
              className={`home-float absolute rounded-2xl bg-white px-4 py-3 shadow-xl ${index ? "end-2 top-4 lg:-end-3" : "start-2 bottom-4 lg:-start-5"}`}
            >
              <p className="text-sm font-bold text-navy">{title}</p>
              <p className="text-xs text-muted">{text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
