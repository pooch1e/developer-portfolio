/**
 * Project data — the featured projects shown as cards on /projects, and the
 * shorter "other work" list beneath them.
 */
import kr8Image from "@/assets/kr8Image.jpg";
import openGalleryImage from "@/assets/openGalleryImage.jpg";
import taskCliImage from "@/assets/taskCli.jpg";
import threeJsImage from "@/assets/threejsExperiments.jpg";
import skacubeImage from "@/assets/skacubeImage.jpg";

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
      "My longest-running project: around fifteen WebGL scenes and shader studies in one React app, from GPGPU particle fields to audio-reactive pieces, with its own API on Cloudflare.",
    tags: ["React", "Three.js", "GLSL", "Hono", "Cloudflare Workers"],
    caseStudy: "/projects/three-js-experiments",
    links: [
      { label: "Live", url: "https://arczpng.com" },
      { label: "Code", url: "https://github.com/pooch1e/threeJsPortfolio" },
    ],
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
    title: "Weather Me",
    summary: "A Next.js weather app with city search, geolocation and a seven-day forecast.",
    links: [{ label: "Code", url: "https://github.com/pooch1e/weather-me" }],
  },
  {
    title: "Artist website",
    summary: "A splash page for the artist Madge Zhou, built in React.",
    links: [
      { label: "Live", url: "https://www.madzoo.lol/" },
      { label: "Code", url: "https://github.com/pooch1e/madge-website" },
    ],
  },
  {
    title: "Birthday website",
    summary: "A deliberately garish birthday card in plain HTML, CSS and JavaScript, with messages from friends.",
    links: [
      { label: "Live", url: "https://trudibirthday.studio/" },
      { label: "Code", url: "https://github.com/pooch1e/trudiBirthdayCard" },
    ],
  },
];
