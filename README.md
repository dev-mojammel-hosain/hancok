# Hancok

<div align="center">
    <a href="https://hancok-fawn.vercel.app/" target="_blank">
    <img src="https://img.shields.io/badge/Live%20Demo-Visit-blue?style=for-the-badge&logo=readthedocs&logoColor=white" alt="Live Demo">
    </a>
</div>
<br>

![Hancok's responsive gaming website on desktop, laptop, tablet, and phone](./src/assets/prev2.png)

![Hancok section previews from the hero and game catalog through the newsletter and footer](./src/assets/prev1.png)

Hancok is a responsive gaming and esports website built from the **Hancok (edu)** Figma design. It brings tournament streams, game deals, an accessories store, and team profiles together in a single page with scroll-driven motion.

## Implementation highlights

- **Figma to front end** : Built all 13 sections, including the Sale and Catalog sections and the newsletter panel that overlaps the footer.
- **Responsive layouts** : Adapted the navigation, content rails, cards, and typography for desktop and mobile.
- **Scroll-driven motion** : Built section animations with GSAP and ScrollTrigger. Lenis handles smooth scrolling, with a reduced-motion path and desktop-only parallax where appropriate.
- **Reusable templates** : Composed the page from Nunjucks sections and shared components. JSON supplies repeatable content such as cards and sliders.
- **Newsletter demo** : The Express server validates newsletter email input, and the form shows success and error states.

## Stack

| Tool | Role |
| --- | --- |
| Vite 7 | Development middleware, HMR, and production bundle |
| Express 5 | Development server, production static hosting, and demo API |
| Nunjucks | Base layout, section partials, and shared components |
| GSAP and ScrollTrigger | Intro timelines and scroll-driven animations |
| Lenis | Smooth scrolling synchronized with the GSAP ticker |
| Playwright | Desktop and mobile verification |

## Getting started

Requires Node.js **20.19+** and npm **10+**.

```bash
git clone https://github.com/dev-mojammel-hosain/hancok.git
cd hancok
npm ci
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the production site into `dist/` |
| `npm start` | Serves an existing production build with Express |
| `npm run preview` | Builds and serves the production site |
| `npm run check:console` | Checks desktop console and HTTP errors, section count, preloader, motion, and image loading |
| `npm run check:mobile` | Checks layout overflow, preloader, requests, and images at 390 px |
| `npm run clean` | Removes `dist/` |

Run the browser checks while the site is running. Set `BASE_URL` to test a different server and `BROWSER_PATH` to point to your Chrome or Edge executable.

## How the project is organized

| Path | Responsibility |
| --- | --- |
| `build/vite-plugin-nunjucks.js` | Renders Nunjucks templates through Vite |
| `src/index.html`, `src/layouts/`, `src/sections/` | Page entry, base layout, and section markup |
| `src/components/`, `src/partials/`, `src/data/` | Shared UI, page partials, and content |
| `src/styles/`, `src/assets/` | Design tokens, section styles, and assets |
| `src/scripts/main.js`, `src/animations/` | Browser startup, section timelines, and smooth scrolling |
| `server/`, `scripts/` | Express server and browser verification |

The preloader hands off to the hero intro in `src/scripts/main.js`. The motion entry at `src/animations/index.js` registers ScrollTrigger, synchronizes Lenis with the GSAP ticker, and gives each section its own `gsap.context()` for teardown. ScrollTrigger refreshes when fonts and images load. In window mode, Lenis scrolls the native document. The optional `createScrollerProxy()` helper supports a custom scroll wrapper.

The design tokens in `src/styles/variables.css` define Hancok’s coral accent (`#FF4655`), charcoal surfaces, Oswald and Barlow Condensed type, and the 1,320 px content and 1,370 px wide rails.

The Express API provides `GET /api/health` and `POST /api/subscribe`. The subscribe endpoint validates the address and returns a demo response.

## Section coverage

Navbar, Hero, About, Popular Games, Tournament / Live, Sale, Catalog, Store, Team, FAQ, Newsletter, Footer, and Copyright.
