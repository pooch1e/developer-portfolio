/**
 * CaseStudy — the /projects/:slug page: renders a project write-up from the
 * case study data, or sends unknown slugs back to /projects.
 */
import { Link, Navigate, useParams } from "react-router-dom";
import { findCaseStudy } from "@/data/caseStudies";
import { ExternalLinks } from "@/components/projects";

export default function CaseStudy() {
  const study = findCaseStudy(useParams().slug);
  if (!study) return <Navigate to="/projects" replace />;

  const { title, intro, image, imageAlt, links, facts, sections } = study;

  return (
    <main className="min-h-screen bg-bg-primary">
      <article className="max-w-3xl mx-auto px-6 py-12">
        <Link
          to="/projects"
          className="font-departure text-sm text-text-muted underline underline-offset-4 decoration-1 hover:bg-highlight-hover"
        >
          Back to projects
        </Link>

        <h2 className="font-departure text-4xl md:text-5xl text-text-primary tracking-[-0.3px] mt-8">{title}</h2>
        <p className="mt-4 text-lg text-text-secondary leading-relaxed max-w-prose">{intro}</p>
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-departure text-sm">
          <ExternalLinks links={links} />
        </div>

        <img
          src={image}
          alt={imageAlt}
          className="block w-full mt-10 aspect-[4/3] object-cover rounded-ui border border-border-primary"
        />

        <dl className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2 border-t border-border-primary pt-6">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="font-departure text-sm text-text-muted">{label}</dt>
              <dd className="mt-1 text-text-primary">{value}</dd>
            </div>
          ))}
        </dl>

        {sections.map(({ heading, body }) => (
          <section key={heading} className="mt-14">
            <h3 className="font-departure text-xl text-text-primary tracking-[-0.3px]">{heading}</h3>
            {body.map((paragraph, index) => (
              <p key={index} className="mt-4 text-text-secondary leading-relaxed max-w-prose">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </article>
    </main>
  );
}
