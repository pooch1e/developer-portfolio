/**
 * Project data — the featured projects shown as cards on /projects, and the
 * shorter "other work" list beneath them.
 */
import kr8Image from "@/assets/kr8Image.jpg";
import openGalleryImage from "@/assets/openGalleryImage.jpg";
import taskCliImage from "@/assets/taskCli.jpg";
import threeJsImage from "@/assets/threejsExperiments.jpg";
import skacubeImage from "@/assets/skacubeImage.jpg";
import fiveHundredImage from "@/assets/fiveHundredImage.svg";
import digitalBabyImage from "@/assets/digitalBabyImage.svg";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface FeaturedProject {
  title: string;
  image: string;
  summary: string;
  tags: string[];
  status?: string;
  caseStudy?: string;
  links: ProjectLink[];
}

export interface OtherProject {
  title: string;
  summary: string;
  links: ProjectLink[];
}

export const featuredProjects: FeaturedProject[] = [
  {
    title: "Digital Baby",
    image: digitalBabyImage,
    summary:
      "Splash page for Digital Baby, a small studio making playful web experiences. One WebGL canvas prints a 3D baby like a darkroom test strip: nine frames, each through its own GLSL effect and Sabattier re-exposure.",
    tags: ["React", "Three.js", "GLSL", "Tailwind", "Cloudflare Workers"],
    links: [{ label: "Live", url: "https://www.digitalbaby.club/" }],
  },
  {
    title: "SkaCube",
    image: skacubeImage,
    summary:
      "A browser viewer for simulated SKA-Low radio telescope data, rendered with a custom volume shader and designed to make dense astronomy data approachable.",
    tags: ["Next.js", "Three.js", "GLSL", "Flask", "GraphQL", "Google Cloud Run"],
    caseStudy: "/projects/skacube",
    links: [
      { label: "Live", url: "https://skacube-blond.vercel.app/" },
      { label: "Code", url: "https://github.com/pooch1e/skacube" },
    ],
  },
  {
    title: "Three.js Experiments",
    image: threeJsImage,
    summary:
      "Varying WebGL scenes and shader studies in one React app, from GPGPU particle fields to audio-reactive pieces, with its own API on Cloudflare.",
    tags: ["React", "Three.js", "GLSL", "Hono", "Cloudflare Workers"],
    caseStudy: "/projects/three-js-experiments",
    links: [
      { label: "Live", url: "https://arczpng.com" },
      { label: "Code", url: "https://github.com/pooch1e/threeJsPortfolio" },
    ],
  },
  {
    title: "Five Hundred",
    image: fiveHundredImage,
    summary:
      "The Australian card game for four, live in the browser. Each table is a Durable Object running a pure rules engine shared with the client, and empty seats go to bots that forget cards like people do.",
    tags: ["Expo", "TypeScript", "Cloudflare Durable Objects", "WebSockets", "Playwright"],
    links: [{ label: "Play", url: "https://five-hundred.joelnskram.workers.dev/" }],
  },
  {
    title: "Task-CLI",
    image: taskCliImage,
    summary:
      "Describe a feature in plain English and this Go command-line tool turns it into a user story with tasks and subtasks, stored locally in SQLite.",
    tags: ["Go", "SQLite", "LLMs"],
    links: [
      { label: "Releases", url: "https://github.com/pooch1e/task-cli/releases/latest" },
      { label: "Code", url: "https://github.com/pooch1e/task-cli" },
    ],
  },
  {
    title: "OpenGallery",
    image: openGalleryImage,
    summary:
      "Search the Harvard, Met and Chicago museum collections in one place and curate your own virtual exhibitions.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Jest"],
    links: [
      { label: "Live", url: "https://www.opencurator.xyz/" },
      { label: "Code", url: "https://github.com/pooch1e/open-curator" },
    ],
  },
  {
    title: "kr8",
    image: kr8Image,
    summary:
      "Turns DJ playlists from Rekordbox or Traktor into record sleeves you can flip through, on desktop and mobile. Built with Simon Busby.",
    tags: ["Electron", "React Native", "Express", "PostgreSQL"],
    status: "In progress",
    links: [
      { label: "Desktop", url: "https://github.com/bluesky2006/kr8-desktop" },
      { label: "Mobile", url: "https://github.com/bluesky2006/kr8-mobile" },
      { label: "Server", url: "https://github.com/bluesky2006/kr8-server" },
    ],
  },
];

export const otherProjects: OtherProject[] = [
  {
    title: "Katas",
    summary:
      "Test-first courses I wrote to learn languages: JavaScript with vitest (language, data structures and OOP), Go with testify, and C# with xUnit.",
    links: [
      { label: "JS", url: "https://github.com/pooch1e/js-katas" },
      { label: "Go", url: "https://github.com/pooch1e/go-katas" },
    ],
  },
  {
    title: "Recipe Tracker",
    summary:
      "A mobile-first PWA for a household's shared recipes: one Cloudflare Worker serving React and a Hono API on D1, behind Cloudflare Access, tested against a real local database.",
    links: [],
  },
  {
    title: "Birthday games",
    summary:
      "Two small web games given as gifts: walk a circular labyrinth collecting memories. Pixi with one shader drawing the whole character grid, a procedurally built maze, and every decision recorded as an ADR.",
    links: [{label: 'code', url: 'https://github.com/pooch1e/artsite'}],
  },
  {
    title: "Save the date",
    summary: "A live invitation site for a client's 30th: tap the flower open, then register interest through Netlify Forms.",
    links: [{label: 'code', url: 'https://github.com/pooch1e/daisy-birthday'}],
  },
  {
    title: "Status reports",
    summary:
      "A cron job runs a Claude Code skill that writes my weekly work report from git, GitHub and issue-tracker data, with a plain shell watchdog that opens an issue if a run fails silently.",
    links: [{label: 'private', url: '/projects'}],
  },
  {
    title: "SparkForge",
    summary: "Random prompt tables for creative writing and role-playing games, with a tested Next.js API.",
    links: [{ label: "Code", url: "https://github.com/pooch1e/spark-tables" }],
  },
  {
    title: "NC News",
    summary: "A Reddit-style news site in React and Tailwind, backed by my own Express and PostgreSQL API.",
    links: [
      { label: "Live", url: "https://nc-news-jkram.netlify.app/" },
      { label: "Frontend", url: "https://github.com/pooch1e/nc-news-fe" },
      { label: "API", url: "https://github.com/pooch1e/NC-News-Project" },
    ],
  },
  {
    title: "Artist website",
    summary: "A splash page for the artist Madge Zhou, built in React.",
    links: [
      { label: "Live", url: "https://www.madzoo.lol/" },
      { label: "Code", url: "https://github.com/pooch1e/madge-website" },
    ],
  },
];
