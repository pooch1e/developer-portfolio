/**
 * Case study data — long-form write-ups for featured projects, keyed by the
 * slug used in /projects/:slug.
 */
import skacubeImage from "@/assets/skacubeImage.jpg";
import threeJsImage from "@/assets/threejsExperiments.jpg";
import type { ProjectLink } from "./projects";

export interface CaseStudy {
  slug: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  links: ProjectLink[];
  facts: { label: string; value: string }[];
  sections: { heading: string; body: string[] }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "three-js-experiments",
    title: "Three.js Experiments",
    intro:
      "A React app that hosts around fifteen independent Three.js scenes and shader studies, with an authenticated API behind it. I started it in September 2025 and it's had nearly 600 commits since, which makes it the project I've spent the most time on.",
    image: threeJsImage,
    imageAlt: "Diagram of the Three.js Experiments app and its scenes",
    links: [
      { label: "Open the experiments", url: "https://arczpng.com" },
      { label: "Code on GitHub", url: "https://github.com/pooch1e/threeJsPortfolio" },
    ],
    facts: [
      { label: "Front end", value: "React 19, Three.js and hand-written GLSL" },
      { label: "Scenes", value: "Eight standalone worlds and seventeen shader studies" },
      { label: "API", value: "Hono on Cloudflare Workers with a D1 database" },
      { label: "Testing", value: "Vitest, with the API tested inside the Workers runtime" },
    ],
    sections: [
      {
        heading: "What's in it",
        body: [
          "Each scene is its own piece. There's a GPGPU particle field built on a flower model, a grid of sprites gated by noise and pushed around by the cursor, a full-screen ASCII shader with mouse ripples, a baked portal scene with shader fireflies, and an animated fox that crossfades between idle, walking and running.",
          "The shader suite is a scene of its own, swapping between seventeen studies at runtime: procedural terrain, GPGPU flow fields, fireworks, a galaxy, coffee smoke, a hologram, halftone shading, a wobbly sphere, morphing particles and a post-processing pipeline among them. Adding ?debug=true to any scene opens a panel for tweaking its uniforms live.",
        ],
      },
      {
        heading: "One pattern for many scenes",
        body: [
          "Fifteen WebGL scenes in one single-page app will fight over the render loop, GPU memory and their own lifecycles unless something keeps them in line. Every scene here follows the same shape: an Experience owns the camera, renderer and loop, a World manages the scene's content, and Objects are the meshes and materials inside it.",
          "Shared utilities for time, sizing, the mouse, asset loading and events live in one place. New scenes extend a base class and override a few hooks rather than setting everything up again, and the shader suite disposes each study's geometry and materials before loading the next.",
        ],
      },
      {
        heading: "Scenes that listen",
        body: [
          "Any scene can opt into a music track with a single hook. It gets a smoothed level for visuals that should breathe with the music, plus named triggers that fire on the frame a frequency band crosses a threshold, for visuals that should step in time with it. Triggers are independent, so different parts of a scene can react to different parts of the mix.",
          "Guessing frequency bands didn't work, so the debug panel draws each trigger's band, threshold and level over the live spectrum. The ribbon scene uses two triggers at once to sweep colour through its ribbons, and the point cloud is driven straight from the spectrum.",
        ],
      },
      {
        heading: "The backend, twice",
        body: [
          "The API started as a Go service on Google Cloud Run with Postgres on Supabase, which I built to learn Go and practise a real deployment. It worked, but a handful of tables meant a Dockerfile, Secret Manager, Cloud Build and a separate database vendor.",
          "I replaced it with Hono on Cloudflare Workers and D1, so DNS, the front end, the API and the database sit with one provider, with no cold starts. Keeping the same routes, session cookie and error format meant the front end barely changed, and existing password hashes still verify.",
          "Sessions are JWTs in an HttpOnly cookie, and an admin dashboard sits behind a role check. The API tests run inside the real Workers runtime against an in-memory database built from the production migrations, and a failing test stops the deploy.",
        ],
      },
      {
        heading: "What's next",
        body: [
          "I've started laying groundwork for WebGPU and Three.js's shading language, TSL, with a WebGPU renderer that sits behind the same interface as the existing one so scenes can move across one at a time.",
        ],
      },
    ],
  },
  {
    slug: "skacube",
    title: "SkaCube",
    intro:
      "A 3D viewer for a simulated SKA-Low 21 cm lightcone, built to make dense radio astronomy data approachable for people without a science background.",
    image: skacubeImage,
    imageAlt: "SkaCube rendering a radio astronomy data cube with its volume shader",
    links: [
      { label: "Open SkaCube", url: "https://skacube-blond.vercel.app/" },
      { label: "Code on GitHub", url: "https://github.com/pooch1e/skacube" },
    ],
    facts: [
      { label: "Front end", value: "Next.js, Three.js and a custom GLSL volume shader" },
      { label: "API", value: "Flask and GraphQL serving a compressed FITS cube" },
      { label: "Hosting", value: "Vercel for the web app, Google Cloud Run for the API" },
      { label: "Delivery", value: "GitHub Actions with keyless Workload Identity" },
    ],
    sections: [
      {
        heading: "Why I built it",
        body: [
          "The Square Kilometre Array's low-frequency telescope, SKA-Low, will produce 21 cm lightcones: three-dimensional cubes of radio data that are hard to read unless you already know what you're looking at.",
          "I came to radio astronomy without a STEM background, so I wanted to see how far design could go in making that kind of data approachable for people like me. SkaCube renders a simulated lightcone you can explore directly in the browser.",
        ],
      },
      {
        heading: "From data to pixels",
        body: [
          "A Flask and GraphQL API serves the cube as a compressed FITS file. The Next.js front end loads it into Three.js and draws it with a custom volume shader, so you see the whole cube at once rather than one image at a time.",
          "Alongside the volume there are slice views for looking at a single plane and live readouts of the values under your cursor.",
        ],
      },
      {
        heading: "A small design system",
        body: [
          "The interface has a design system of its own: tokens, light and night themes, colormaps designed for this data, and one retro monospace typeface. Keeping it small meant the data stayed the loudest thing on screen.",
        ],
      },
      {
        heading: "Shipping it",
        body: [
          "Everything is containerised. The web app is deployed on Vercel and the API on Google Cloud Run. Deploys run from GitHub Actions using keyless Workload Identity authentication, and each API release is smoke-tested before it takes traffic.",
          "I built it with an agentic workflow, and the architecture decision records and backlog in the repository document the decisions along the way.",
        ],
      },
    ],
  },
];

export function findCaseStudy(slug: string | undefined) {
  return caseStudies.find((study) => study.slug === slug);
}
