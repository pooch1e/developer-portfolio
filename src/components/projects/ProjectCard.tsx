/**
 * ProjectCard — one featured project: preview image, title, a one-line
 * summary, a plain comma-separated stack line, and its links. Each part sits
 * on a row of the parent grid's subgrid, so titles, stack lines and links line
 * up across cards in the same row even when the text above them wraps
 * differently.
 */
import { Link } from "react-router-dom";
import type { FeaturedProject } from "@/data/projects";
import { ExternalLinks } from "./ExternalLinks";

export default function ProjectCard({ title, image, summary, tags, status, caseStudy, links }: FeaturedProject) {
  return (
    <article className="grid grid-rows-subgrid row-span-5 gap-y-2">
      <img
        src={image}
        alt={`Screenshot of ${title}`}
        className="block w-full aspect-[4/3] object-cover rounded-ui border border-border-primary mb-2"
      />

      <h3 className="font-departure text-xl text-text-primary tracking-[-0.3px]">
        {caseStudy ? (
          <Link to={caseStudy} className="hover:bg-highlight-hover">
            {title}
          </Link>
        ) : (
          title
        )}
        {status && <span className="ml-3 text-sm text-text-muted">{status}</span>}
      </h3>

      <p className="text-text-secondary leading-relaxed">{summary}</p>

      <p className="font-departure text-sm text-text-muted">{tags.join(", ")}</p>

      <div className="flex flex-wrap content-start gap-x-5 gap-y-2 pt-2 font-departure text-sm">
        {caseStudy && (
          <Link to={caseStudy} className="text-text-primary underline underline-offset-4 decoration-1 hover:bg-highlight-hover">
            Read the case study
          </Link>
        )}
        <ExternalLinks links={links} />
      </div>
    </article>
  );
}
