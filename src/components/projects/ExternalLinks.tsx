/**
 * ExternalLinks — a project's outbound links (live site, code, releases),
 * opening in a new tab.
 */
import { textLink } from "@/components/ui/textLink";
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
          className={`${textLink} text-text-secondary hover:text-text-primary`}
        >
          {label}
        </a>
      ))}
    </>
  );
}
