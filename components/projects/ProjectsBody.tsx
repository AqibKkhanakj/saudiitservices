import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectArt } from "@/components/projects/ProjectArt";
import { Container } from "@/components/ui/Container";

export function ProjectsBody({
  projects, steps, stepsTitle, note, base, featuresTitle,
}: {
  projects: Project[];
  steps: { title: string; text: string }[];
  stepsTitle: string;
  note: string;
  base: "" | "/ar";
  featuresTitle: string;
}) {
  return (
    <>
      <section className="py-16">
        <Container className="space-y-20">
          {projects.map((p, i) => (
            <article key={p.art}>
              <div className="grid items-center gap-8 lg:grid-cols-2">
              <figure className={i % 2 ? "lg:order-last" : ""}>
                <ProjectArt kind={p.art} label={p.title} />
              </figure>
              <div>
                <h2 className="font-display text-3xl leading-snug text-navy">{p.title}</h2>
                <p className="mt-4 leading-7 text-muted">{p.summary}</p>
                {p.facts.length > 1 && (
                <dl className="mt-6 space-y-3 rounded-3xl border border-line bg-white p-6 text-sm leading-6">
                  {p.facts.map((f) => (
                    <div key={f.label}>
                      <dt className="font-semibold text-navy">{f.label}</dt>
                      <dd className="text-muted">{f.text}</dd>
                    </div>
                  ))}
                </dl>
                )}
                <Link href={`${base}/services/${p.service.slug}/`} className="mt-5 inline-block font-semibold text-navy underline">
                  {p.service.label}
                </Link>
              </div>
              </div>
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-navy">{featuresTitle}</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {p.features.map((f) => (
                    <li key={f.title} className="rounded-2xl border border-line bg-white p-4">
                      <h4 className="font-semibold text-navy">{f.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-muted">{f.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
          <p className="max-w-3xl text-sm leading-6 text-muted">{note}</p>
        </Container>
      </section>
      <section className="bg-sand/70 py-16">
        <Container>
          <h2 className="font-display text-3xl text-navy">{stepsTitle}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-line bg-white p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy font-semibold text-gold">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
