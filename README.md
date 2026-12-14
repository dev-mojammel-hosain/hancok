# Hancok

Premium GSAP motion website built from the Figma file `Hancok (edu)`. All 13
sections are implemented, including the nested Catalog inside Sale and the
Newsletter CTA that overlaps the Footer by 83 px.

## Requirements

- Node.js `>= 20.19`
- npm `>= 10`

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Express + Vite middleware development server on `http://127.0.0.1:3000` |
| `npm run build` | Production build into `dist/` |
| `npm start` | Serve the production build with Express |
| `npm run preview` | Build and start the production server |
| `npm run check:console` | Headless Edge/Chrome pass checking console errors, 404s, section count, preloader handoff, Lenis, ScrollTrigger, and lazy images |
| `npm run check:mobile` | 390 px pass checking sections, preloader, horizontal overflow, HTTP failures, and eager/lazy images |
| `npm run clean` | Remove `dist/` |

## Stack

- **Express 5** — application server, API stubs, production static hosting.
- **Vite 7** — module graph, HMR, CSS pipeline, production bundling.
- **Nunjucks** — layouts and section partials rendered through
  `build/vite-plugin-nunjucks.js`.
- **GSAP + ScrollTrigger** — centralized in `src/animations/`.
- **Lenis** — window-mode smooth scrolling, integrated with the GSAP ticker.

## Project map

```text
build/                  Custom Vite HTML/Nunjucks plugin
server/                 Express development and production server
public/                 Static public files (favicon)
src/
  index.html            Vite entry (extends the Nunjucks base layout)
  layouts/              Nunjucks base layouts
  partials/             Shared head/scripts partials
  sections/             One isolated folder per Figma section
  components/           Shared UI components
  styles/               variables.css, global.css, preloader.css, section styles
  animations/           GSAP + Lenis core, config, context registry, effects
  scripts/              Browser entry (main.js)
  data/                 Content JSON for repeatable cards/sliders
  assets/               Fonts, icons, and section imagery
scripts/                Verification tooling
```

## Motion API

`src/animations/index.js` is the only boot entry. It:

- registers `ScrollTrigger`;
- applies global GSAP defaults and easing presets;
- starts Lenis in window mode and synchronizes it with `ScrollTrigger.update`
  and `gsap.ticker`;
- exposes a `motion.registerSection(name, { root, setup })` helper that wraps
  each section in its own `gsap.context()`;
- tears everything down on HMR via `motion.destroy()`.

Window-mode Lenis does not require `ScrollTrigger.scrollerProxy`. An opt-in
`createScrollerProxy()` helper is exported for a future wrapper-based smooth
scroll implementation.

Each section owns an animation module in `src/animations/` and is registered in
order from `initMotion()`. Section timelines live inside the section's scoped
`gsap.context()`, and desktop-heavy parallax is gated by `gsap.matchMedia()`.

## Design tokens

`src/styles/variables.css` contains the exact Phase 1 values:

- Figma colors: `#FF4655`, `#121212`, `#191919`, `#212121`, `#212529`,
  `#FFFFFF`, `#DDDDDD`, `#666666`, glass tints, and image scrim.
- Oswald and Barlow Condensed Google Fonts import.
- Desktop type roles with inferred line heights and tracking.
- 1320 px container, 1370 px wide rail, 20 px gutters, Figma radii.
- Motion durations/eases mirrored in `src/animations/config.js`.
- Custom scrollbar, selection, focus, skip-link, and utility classes.

## Current status

All 13 sections are built and verified:

1. Navbar
2. Hero / Banner
3. About
4. Popular Games
5. Tournament / Live
6. Sale / Black Friday
7. Catalog (nested in Sale)
8. Store / Accessories
9. Team
10. FAQ
11. Newsletter CTA (83 px Footer overlap)
12. Footer
13. Copyright

A branded preloader hands off into the Hero intro. `ScrollTrigger.refresh()`
runs after fonts, window load, and lazy-image loads. `/api/health` and
`POST /api/subscribe` are available, and the newsletter form exercises the
subscribe endpoint with success/error states.

Verification: `npm run build` and `npm run check:console` pass in development
and against the production server.
