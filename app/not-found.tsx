import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="Page not found"
        description="The page you requested is not available. You can return home or browse the services directory."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Page not found" },
        ]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/services/" variant="secondary">
            View services
          </Button>
        </div>
      </PageHero>
      <section className="py-16">
        <Container className="max-w-2xl">
          <p className="text-base leading-7 text-muted">
            Use the main navigation to open services, industries, locations,
            contact, or quotation pages.
          </p>
        </Container>
      </section>
    </>
  );
}
