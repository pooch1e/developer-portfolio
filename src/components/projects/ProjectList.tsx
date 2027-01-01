/**
 * ProjectList — the /projects page: a two-column grid of featured project
 * cards, then a plain list of smaller and earlier work.
 */
import ProjectCard from "./ProjectCard";
import { ExternalLinks } from "./ExternalLinks";
import { featuredProjects, otherProjects } from "@/data/projects";

export default function ProjectList() {
  return (
    <main className="min-h-screen bg-bg-primary">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="sr-only">Projects</h1>
        <h2 className="font-departure text-sm text-text-muted mb-8">Selected work</h2>
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>

        <section className="mt-24 border-t border-border-primary pt-8">
          <h2 className="font-departure text-sm text-text-muted mb-6">Other work</h2>
          <ul className="flex flex-col divide-y divide-border-primary">
            {otherProjects.map(({ title, summary, links }) => (
              <li key={title} className="py-4 grid gap-1 md:grid-cols-[12rem_1fr_auto] md:gap-6 md:items-baseline">
                <h3 className="font-departure text-text-primary">{title}</h3>
                <p className="text-text-secondary">{summary}</p>
                <div className="flex gap-4 font-departure text-sm">
                  <ExternalLinks links={links} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
