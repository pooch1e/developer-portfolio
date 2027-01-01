# Developer Portfolio

Joel Kram's portfolio: React 19, TypeScript, Tailwind CSS 4 and Three.js, built with Vite and served as static assets from Cloudflare.

## Getting started

```bash
npm install
npm run dev      # dev server on http://localhost:5173
npm run build    # typecheck, then build to dist/
npm run preview  # serve the production build
npm run lint
```

## Structure

```
World/                 Three.js scenes
  World.ts             Home scene: renderer, sizing, loop, teardown
  uniforms.ts          Shared uniforms and the constants that describe the stack
  framing.ts           Camera, and where the stack sits for each frame shape
  PointerControl.ts    Pointer input to uniforms
  stack.ts             The platters (instanced mesh and material)
  streams.ts           The data tracks behind them
  shading/             TSL building blocks: dithering, hashing, per-slice behaviour
  headshot/            Point cloud portrait on the about page
src/
  pages/               Home, About, CaseStudy
  components/          Layout, project list and cards, shared link style
  data/                Project and case study content
  provider/            Theme provider and hook
public/                Favicon, robots.txt, llms.txt, 3D scans
```

Imports use `@/` for `src/` and `@world/` for `World/`. Source files stay under 200 lines, enforced by ESLint's `max-lines`.

## The home scene

A stack of data platters in one-bit ink. Each slice carries its own barcode, turns at its own speed, and throws a dashed track across the frame behind it.

- **Move** the pointer to grip the nearest platters and drag them round.
- **Press** to rewrite the whole stack outwards from that platter.

Shaders are written in TSL, so the same source runs on WebGPU and falls back to WebGL 2. The canvas is drawn at one pixel per 2x2 CSS pixels and scaled up unsmoothed, which keeps it crisp next to Departure Mono and cheap to render. Ink colour follows the theme, and the paper is transparent. With reduced motion requested, the scene is a still.

Good places to start tweaking: `SLICES`, `SLICE_GAP` and `TILT` in `uniforms.ts`, `PIXEL_SIZE` in `World.ts`, and `sliceRadius` in `shading/platter.ts` for the silhouette.

## Adding a project

Add an entry to `src/data/projects.ts`. For a write-up, add one to `src/data/caseStudies.ts` and point the project's `caseStudy` at `/projects/<slug>`.

## Deployment

`wrangler.jsonc` serves `dist/` as a single-page app on Cloudflare.

## Acknowledgments

- The Three.js community for documentation and examples
- Dominic Jomaa for his mentorship

## License

MIT
