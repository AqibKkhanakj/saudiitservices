import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { assetPath } from "@/lib/asset";

export function HomeHero({
  imageAlt,
  children,
}: {
  imageAlt: string;
  children: ReactNode;
}) {
  return (
    <section className="home-hero relative overflow-hidden text-white">
      <Container className="relative grid items-center gap-12 pt-6 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:pt-10 lg:pb-24">
        <div className="reveal">{children}</div>
        <div className="reveal lg:mt-12 lg:self-start">
          <img
            src={assetPath("/home/bi.webp")}
            alt={imageAlt}
            fetchPriority="high"
            width={800}
            height={500}
            className="h-72 w-full rounded-[28px] border border-white/15 object-cover shadow-2xl sm:h-[420px] lg:h-[min(372px,max(252px,calc(100svh-198px)))]"
          />
        </div>
      </Container>
    </section>
  );
}
