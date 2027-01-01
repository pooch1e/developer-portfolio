/**
 * Header — on the home page, a large name, role and positioning line over the
 * scene with stacked navigation; on inner pages, a compact single-row bar so
 * the content comes first.
 */
import { Link, NavLink, useLocation } from "react-router-dom";
import { textLink } from "@/components/ui/textLink";
import { MAIN_NAV_ID } from "./mainNav";

const ROLE = "Frontend Engineer";
const POSITIONING =
  "I build interactive, data-rich interfaces for the web, mostly with React, WebGL and GLSL. Based in London and Melbourne.";

const internalLinks = [
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
];

const externalLinks = [
  { href: "https://github.com/pooch1e", label: "GitHub" },
  { href: "https://www.linkedin.com/in/joel-kram/", label: "LinkedIn" },
];

function NavLinks({ direction }: { direction: "row" | "column" }) {
  const layout = direction === "row" ? "flex-row gap-6" : "flex-col items-start gap-3";
  return (
    <nav
      id={MAIN_NAV_ID}
      aria-label="Main navigation"
      className={`flex w-fit ${layout} font-departure`}
    >
      {internalLinks.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `${textLink} ${isActive ? "text-text-primary" : "text-text-secondary"}`
          }
        >
          {label}
        </NavLink>
      ))}
      {externalLinks.map(({ href, label }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${textLink} text-text-secondary`}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

export default function Header() {
  const isHomePage = useLocation().pathname === "/";

  if (isHomePage) {
    return (
      <header className="relative z-40 w-fit max-w-full p-12 text-text-primary">
        <h1 className="font-departure text-6xl md:text-8xl tracking-[-0.3px] inline-block hover:bg-highlight-hover">
          <Link to="/" aria-label="Joel Kram, home">
            Joel Kram
          </Link>
        </h1>
        <p className="font-departure text-base mt-2">{ROLE}</p>
        <p className="mt-4 max-w-md text-text-secondary leading-relaxed">{POSITIONING}</p>
        <div className="mt-8 text-lg">
          <NavLinks direction="column" />
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 bg-bg-primary">
      <div className="px-6 md:px-12 py-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <Link to="/" className="font-departure text-xl text-text-primary hover:bg-highlight-hover">
          Joel Kram
        </Link>
        <NavLinks direction="row" />
      </div>
    </header>
  );
}
