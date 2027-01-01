import { createMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = {
  ...createMetadata({
    title: "Thank you",
    description: "Your enquiry has been sent to Earthscapes IT Solutions.",
    path: "/thank-you/",
  }),
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <>
      <PageHero
        eyebrow="Enquiry sent"
        title="Thank you"
        description="Your enquiry has been sent. We will reply using the contact details you provided."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Thank you" }]}
      />
      <section className="py-16">
        <Container className="flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/work/">See our work</Button>
        </Container>
      </section>
    </>
  );
}
