import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CtaBand({
  title = "Discuss your next software or transformation project",
  description = "Share the business need, current systems, and timeline. We will respond with a consultation or quotation path.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="border-t border-gold/30 bg-navy-mid py-16 text-white">
      <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-sand/80">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/quote/">Request a quotation</Button>
          <Button href="/contact/" variant="secondary">
            Request a consultation
          </Button>
        </div>
      </Container>
    </section>
  );
}
