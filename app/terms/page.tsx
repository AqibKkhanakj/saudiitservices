import { createMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = createMetadata({
  title: "Terms of Use",
  description: "Terms of use for the Earthscapes IT Solutions website: how its content, enquiry forms, and links may be used.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of use"
        description="These terms apply to use of this website. Project work, if commissioned, will be governed by a separate agreement."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Terms of use" },
        ]}
      />
      <section className="py-16">
        <Container className="max-w-3xl space-y-5 text-sm leading-7 text-muted">
          <p>
            The content on this website describes services in general terms. It
            is not a proposal, quotation, or commitment to deliver a specific
            system until scope is agreed in writing.
          </p>
          <p>
            Service descriptions are intended to help organisations assess fit.
            Timelines, fees, and responsibilities are confirmed only after
            discovery and a written quotation or contract.
          </p>
          <p>
            You may not misuse the website, attempt to disrupt it, or submit
            unlawful or misleading enquiry content.
          </p>
        </Container>
      </section>
    </>
  );
}
