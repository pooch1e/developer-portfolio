/**
 * ExternalLinks — a project's outbound links (live site, code, releases),
 * opening in a new tab.
 */
import type { ProjectLink } from "@/data/projects";

export function ExternalLinks({ links }: { links: ProjectLink[] }) {
  return (
    <>
      {links.map(({ label, url }) => (
        <a
          key={url}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-text-secondary underline underline-offset-4 decoration-1 hover:text-text-primary hover:bg-highlight-hover"
        >
          {label}
        </a>
      ))}
    </>
  );
}
