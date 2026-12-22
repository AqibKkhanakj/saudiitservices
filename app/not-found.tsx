import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="py-24">
      <Container className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
          404
        </p>
        <h1 className="mt-3 font-display text-4xl text-navy">Page not found</h1>
        <p className="mt-4 text-base leading-7 text-muted">
          The page you requested is not available. You can return home or browse
          the services directory.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/services/" variant="outline">
            View services
          </Button>
        </div>
      </Container>
    </section>
  );
}
