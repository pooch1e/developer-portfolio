/**
 * About — the /about page: a 3D headshot scan pinned in the left column on
 * large screens while the right column (bio, current role, contact details
 * and résumé) scrolls with the page.
 */
import resume from "../assets/docs/JoelKram_FrontendEngineer_2026.pdf";
import { Headshot } from "../../World/headshot/Headshot.tsx";

const EMAIL = "joelnskram@gmail.com";
const linkClass = "underline underline-offset-4 decoration-1 hover:bg-highlight-hover";

const currentRole = {
  company: "Sentric/Believe",
  period: "Since November 2025",
  highlights: [
    "Shipped more than 15 design system components built to Figma specs, each with Storybook stories, tests and changesets.",
    "Rolled out an elevation and shadow system that handles dark mode and multi-brand theming, and moved hardcoded colours to semantic tokens.",
    "Set up integration testing with MSW and React Testing Library for an app that had none.",
    "Fix priority production bugs, often within a day.",
  ],
  stack: "React, TypeScript, Tailwind, TanStack Query, Zod, Zustand, Radix, Storybook, MSW and .NET",
};

export default function About() {
  return (
    <main className="min-h-screen bg-bg-primary">
      <section className="max-w-5xl mx-auto px-6 py-12 text-text-primary grid gap-10 lg:grid-cols-2 lg:items-start">
        {/* Offset clears the sticky site header so the scan never slides under it. */}
        <div className="lg:sticky lg:top-24">
          <Headshot />
        </div>
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4 max-w-prose text-text-secondary leading-relaxed">
            <p>
              I build interactive interfaces for the web, mostly with React, Three.js and GLSL, and I like
              making dense or technical things feel approachable and fun to explore.
            </p>
            <p>
              Before development I worked in production, customer service and the arts, so I know how to
              collaborate, adapt and stick with a problem until it's solved.
            </p>
          </div>

          <section className="flex flex-col gap-3 border-t border-border-primary pt-6">
            <h2 className="font-departure text-sm text-text-muted">Currently</h2>
            <p className="font-departure text-lg">
              {currentRole.company}
              <span className="ml-3 text-sm text-text-muted">{currentRole.period}</span>
            </p>
            <ul className="list-['-_'] pl-4 space-y-1.5 max-w-prose text-text-secondary leading-relaxed">
              {currentRole.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="font-departure text-sm text-text-muted">{currentRole.stack}</p>
          </section>

          <section className="flex flex-col gap-3 border-t border-border-primary pt-6">
            <p className="text-text-primary">I'm open to freelance and contract work.</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 font-departure">
              <a href={`mailto:${EMAIL}`} className={linkClass}>
                {EMAIL}
              </a>
              <a href={resume} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Résumé (PDF)
              </a>
              <span className="text-text-muted">London/Melbourne</span>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
