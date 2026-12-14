# Hancok — Figma Build Plan (Hancok (edu))

**Figma file:** `Hancok (edu)` — key `DSL448tKoNkiKoKyil7Rak`
**Figma URL:** https://www.figma.com/design/DSL448tKoNkiKoKyil7Rak/Hancok--edu-?node-id=1-2
**Page / frame:** Page 1 (`0:1`) / `Desktop - 1` (`1:2`)
**Design size:** 1920 × 8780 px — one desktop frame only
**Inspected with:** official Figma MCP — `create_session`, `get_metadata` (full 455-line node tree), `get_design_context` on Hero (`19:2`), and `get_variable_defs` (no file variables).
**Current state:** All 13 sections are built. Final polish and production verification are complete.

> **Source of truth:** this file controls build order, node IDs, asset exports, and motion plans. `.clinerules` defines the “continue next node” workflow.
>
> **MCP note:** use `create_session`, `get_metadata`, and `get_design_context` for the current section only. `get_design_context` returns temporary asset URLs that expire after ~7 days; download assets immediately into `/public/assets/<section-slug>/` and never use the temporary URLs at runtime.
>
> **Rate-limit guard:** if a fresh MCP query fails, use the node IDs and asset notes recorded here. Never invent IDs or re-query the entire file for one section.

### Revision notes vs. the previous copy
- Hero social icons are individually addressable (`13:28`–`13:52`), not a flattened row.
- Popular uses two separate 40 × 40 slider buttons (`30:75`, `30:76`), not one 40 × 100 composite.
- Store uses two 50 × 50 slider buttons (`46:65`, `46:69`).
- Team and Footer social rows expose individual icon nodes.
- Sale artwork/copy mismatches: item 3 text is a duplicate Horizon block while the preview shows Football Manager 2021; item 4 text says Industries of Titan while the preview shows UPDATE XII. Flag and resolve before building.
- Figma FAQ heading node `56:5` is mislabeled “WE PROVIDE ALL GAMING ACCESORIES”; the visual copy is the FAQ heading.
- No Figma variables exist; keep using `src/styles/variables.css`.

---

## Progress checklist

- [x] 01 - Navbar (node-id: 9:18)
- [x] 02 - Hero / Banner (node-id: 19:2)
- [x] 03 - About (node-id: 28:60)
- [x] 04 - Popular Games (node-id: 30:85)
- [x] 05 - Tournament / Live (node-id: 33:28)
- [x] 06 - Sale / Black Friday (node-id: 40:67)
- [x] 07 - Catalog (node-id: 40:65)
- [x] 08 - Store / Accessories (node-id: 48:74)
- [x] 09 - Team (node-id: 54:80)
- [x] 10 - FAQ (node-id: 57:8)
- [x] 11 - Newsletter CTA (node-id: 59:11)
- [x] 12 - Footer (node-id: 62:2)
- [x] 13 - Copyright (node-id: 62:9)

**Next section:** None — all 13 sections are complete.

---

## Global build contract

### Frame and layout
- Rebuild absolutely positioned Figma groups with semantic CSS grid/flex. This file has no Auto Layout.
- Global container: **1320 px**; Store’s slider rail: **1370 px** (25 px inner padding each side).
- Page gutters: 300 px at 1920; use `--page-gutter` below that.
- Recurring grid gap: **20 px**; Team row gap: **30 px**; FAQ column gutter: **242 px** and row gap: **151 px**.
- Section vertical padding: 90–100 px (FAQ 55 / 200; About 34 / 80).
- Bands alternate: `#121212` → `#191919` → `#121212` → …
- Only a desktop frame exists. Responsive behavior is derived and must be documented in the section CSS.

### Tokens and assets
- Use `src/styles/variables.css` and `src/styles/global.css` only. Do not hardcode new colors, fonts, spacing, radii, or eases.
- Exact palette: `#FF4655`, `#121212`, `#191919`, `#212121`, `#212529`, `#FFFFFF`, `#DDDDDD`, `#666666`, glass `rgba(37,36,36,.29/.38)`, image scrim `rgba(0,0,0,.2)`.
- Fonts: Oswald and Barlow Condensed only.
- Export every current-section raster/SVG into **`/public/assets/<section-slug>/`**. Create the folder if missing.
- Resolve image assets with official `get_design_context`; download the temporary URLs immediately with `curl -L` or `Invoke-WebRequest`.
- Use AVIF/WebP + JPEG fallback for photos, transparent WebP/PNG for cutouts, and optimized SVG for vectors.
- Every image gets explicit dimensions, `loading="lazy"` below the fold, and alt text.

### Section files
```text
src/sections/<section-slug>/index.njk      section markup only
src/styles/sections/<section-slug>.css     section-scoped styles
src/animations/<section-slug>.js           dedicated GSAP module
public/assets/<section-slug>/              exported images and SVGs
```

- Root markup: `<section class="s-<slug>" data-section="<slug>" id="<slug>">`.
- Styles use the `s-<slug>` prefix; no global selectors.
- Section JS exports `init<Section>()`; it calls `motion.registerSection('<slug>', { root, setup })` and returns the registration record.
- Register the module in `src/animations/index.js` (import + invoke inside `initMotion()`), preserving section order.
- Use `gsap.context()` from the registry; never create unscoped global tweens.
- Reuse registered effects (`fadeUp`, `clipReveal`, `drawRule`) where they fit.
- Use `gsap.matchMedia()` for desktop/tablet/mobile and reduced-motion branches.
- Keep Lenis as the only smooth-scroll layer; call `motion.stopScroll()` for menus/modals and `motion.startScroll()` after.

### Interaction and accessibility
- Figma has no hover, focus, active, error, or success states. Add tasteful states that match the audit.
- Minimum touch target 44 × 44 px on mobile.
- Provide `alt`, labels, `aria-expanded`, `aria-controls`, and keyboard support for sliders, accordions, and menus.
- Respect `prefers-reduced-motion`: no pins, no scrub parallax, no cursor, short fades only.
- Add a legibility scrim where text sits over photography (hero, stream cards, team cards). These are approved additions.

### Definition of done for one section
1. Markup, scoped CSS, and dedicated animation module exist.
2. Asset folder contains every required export.
3. Section is registered in `src/animations/index.js`.
4. Responsive behavior is implemented at 1920 / 1440 / 1024 / 768 / 390.
5. `npm run build` passes.
6. `npm run check:console` passes with zero console errors and zero 404s.
7. `FIGMA_PLAN.md` checkbox is changed to `- [x]`.
8. Stop and report; do not start the next section.

---

## Section roadmap

### 01 — Navbar

**Primary node:** `9:18` · **Slug:** `navbar` · **Band:** transparent overlay, 1320 × 42 at x300 / y25

**Important nested nodes**

| Role | Node ID | Notes |
| --- | --- | --- |
| Navbar root | `9:18` | 1320 × 42, overlays hero |
| Center link group | `3:25` | 514 × 24 |
| Home | `2:9` | Oswald 400 / 16, `#DDDDDD` |
| About us | `2:17` | — |
| Tornament | `3:20` | Copy typo; decide fix vs. fidelity |
| Store | `3:21` | — |
| Team | `3:22` | — |
| FAQ | `3:23` | — |
| Contact Us | `3:24` | — |
| Logo group | `8:4` | 124 × 42 |
| Logo wordmark | `2:8` | Barlow Condensed 700 / 35 / 0.03em |
| Logo red dot | `8:2` | 9 × 9 ellipse, `#FF4655` |
| Right group | `11:27` | 168 × 27.3 |
| Sign-in group | `9:12` | 61 × 24 |
| Sign-in text | `8:7` | Oswald 400 / 16, white |
| Sign-in icon | `9:8` | 14 × 14 SVG |
| Globe | `11:22` | 25 × 25 SVG |
| Search | `11:24` | 25 × 25 SVG |

**Required assets — `/public/assets/navbar/`**

| Asset | Node | Export |
| --- | --- | --- |
| Sign-in icon | `9:8` | `sign-in.svg` (14 × 14) |
| Globe | `11:22` | `globe.svg` (25 × 25) |
| Search | `11:24` | `search.svg` (25 × 25) |
| Logo (optional) | `8:4` / `2:8` / `8:2` | `logo-hancok.svg`; HTML/CSS wordmark acceptable |

**Layout**
- Three-zone bar: logo left, nav centered, account/search right.
- Transparent at the top of the hero; add a scrolled state.
- No mobile design. Derive a compact bar + full-screen drawer below 1024 px.

**GSAP / ScrollTrigger plan**
- On load: logo mask, links `y:-16 → 0` stagger 0.05, right icons fade.
- `ScrollTrigger.create` at 80 px: warm-black background, backdrop blur, 1 px bottom rule.
- Hide on scroll down / show on scroll up with `gsap.quickTo`; keep accessible when focused.
- Link hover: underline scaleX from left, 2 px lift; no letter-spacing tween.
- Mobile drawer: clip-path circular reveal, staggered links, `motion.stopScroll()` / `startScroll()`.
- Reduced motion: opacity-only entrance, no hide/show transform, no blur transitions.

---

### 02 — Hero / Banner

**Primary node:** `19:2` · **Slug:** `hero` · **Band:** full-bleed 1920 × 1080

**Important nested nodes**

| Role | Node ID | Notes |
| --- | --- | --- |
| Hero root | `19:2` | Image + text + socials |
| Background image | `11:20` | 1920 × 1080; robot / red-arc key art |
| Text block | `11:38` | 611 × 304 at x300 / y337 |
| Eyebrow — LIFE TIME | `11:28` | Oswald 400 / 27 / 0.1em |
| Title group | `11:32` | 611 × 89 |
| H1 — GAMING EXPERIENCE | `11:29` | Oswald 600 / 60 |
| White rule | `11:30` | 90 × 4 at x821 / y449 |
| Body copy | `11:31` | Oswald 400 / 16 / 24, 3 lines |
| CTA group | `11:37` | 128 × 50 at y591 |
| CTA background | `11:33` | White rectangle |
| CTA label | `11:34` | “View More”, `#121212` |
| CTA arrow | `11:35` | 25 × 25 double chevron |
| Social row | `15:2` | 200 × 35 at x300 / y942 |
| Facebook icon | `13:28` / `13:13` / `13:24` | 35 × 35 circle + 20 × 20 glyph |
| LinkedIn icon | `13:29` / `13:30` / `13:37` | 35 × 35 circle + 20 × 20 glyph |
| Twitter icon | `13:39` / `13:40` / `13:45` | 35 × 35 circle + 20 × 20 glyph |
| Instagram icon | `13:48` / `13:49` / `13:52` | 35 × 35 circle + 20 × 20 glyph |

**Required assets — `/public/assets/hero/`**

| Asset | Node | Export |
| --- | --- | --- |
| Hero background | `11:20` | `hero-banner.avif/.webp/.jpg` + 2× (resolve via `get_design_context`) |
| Facebook | `13:24` | `social-facebook.svg` (20 × 20) |
| LinkedIn | `13:37` | `social-linkedin.svg` |
| Twitter | `13:45` | `social-twitter.svg` |
| Instagram | `13:52` | `social-instagram.svg` |
| Row fallback | `15:2` | `hero-socials.svg` (200 × 35) |
| Double chevron | `11:35` | `arrow-double-right.svg` (25 × 25) |

**Layout**
- Full-bleed cover image, 1080 px tall; text starts at 31% of viewport height.
- Text column max 611 px; social row near the bottom.
- Add a left-to-right dark scrim for legibility; not present in Figma.

**GSAP / ScrollTrigger plan**
- Master timeline: background clip-up + `scale:1.18 → 1`, eyebrow y20, H1 masked lines + 4° skew, white rule scaleX, body lines stagger, CTA slide + arrow nudge, socials stagger.
- Use SplitText for H1/body; mask each line.
- Scroll exit: background `yPercent:12`, content `y:-80` / opacity .35, socials fade; scrub.
- CTA magnetic hover with red fill sweep.
- Reduced motion: static image, opacity-only text reveal, no parallax.

---

### 03 — About

**Primary node:** `28:60` · **Slug:** `about` · **Band:** `#121212`, 1920 × 912

**Important nested nodes**

| Role | Node ID | Notes |
| --- | --- | --- |
| About root | `28:60` | 1920 × 912 at y1080 |
| Background | `20:11` | `#121212` |
| Heading group | `20:8` | 518 × 112 at x298 / y34 |
| Heading text | `20:4` | Oswald 600 / 38 / 0.07em, 2 lines |
| Red rule | `20:5` | 120 × 3 |
| Image group | `20:15` | 708 × 407 at x290 / y203 |
| Image | `20:10` | 700 × 400, radius `0 0 65 0` |
| L-border | `20:12` / `20:13` | 163 × 7 + 7 × 157 red lines |
| Text column | `27:2` | 468 × 403 at x1080 / y200 |
| Subhead | `24:2` | Oswald 600 / 27 / 0.03em |
| Body | `25:44` | Oswald 400 / 18 |
| Checklist | `25:43` | 6 rows |
| Checklist rows | `25:6`, `25:23`, `25:27`, `25:31`, `25:35`, `25:39` | 32 px pitch |
| Check icons | `24:3`, `25:25`, `25:29`, `25:33`, `25:37`, `25:41` | 15 × 15 |
| View More | `25:125` / `25:126` / `25:127` / `25:128` | 128 × 50 + 25 px arrow |
| Counter row | `28:59` | 1320 × 172 at y660 |
| Counter cards | `28:13`, `28:36`, `28:43`, `28:52` | 315 × 170, `0 50 0 50` |
| Values | `28:8`, `28:41`, `28:48`, `28:57` | 112k / 12M / 100k / 844 |
| Labels | `28:11`, `28:39`, `28:46`, `28:55` | Community Earning / Total Member / Streams Complete / Total Sponsers |
| Red dots | `28:9`, `28:42`, `28:49`, `28:58` | 12 × 12 |

**Required assets — `/public/assets/about/`**

| Asset | Node | Export |
| --- | --- | --- |
| Community image | `20:10` | `about-community.webp` (700 × 400; resolve via `get_design_context`) |
| Check icon | `24:3` | `check.svg` (15 × 15) |
| L-border | `20:12` / `20:13` | optional `about-corner.svg`; CSS lines preferred |
| Double chevron | `25:128` | shared `arrow-double-right.svg` |

**Layout**
- Heading above the left image; asymmetric 2-column grid (708 image / 468 text).
- Image radius `0 0 65 0`; red L-border at top-left.
- Four counter cards across the 1320 rail, 20 px gaps.
- Checklist is 6 rows at 32 px pitch.

**GSAP / ScrollTrigger plan**
- Heading lines mask + red rule draw; L-border draws horizontally then vertically.
- Image clip `inset(0 100% 0 0) → 0` + `scale:1.1 → 1`; internal parallax `yPercent:-8 → 8`.
- Checklist rows stagger from x:-20; check icons pop with `scale:.5 → 1`, `rotate:-90 → 0`.
- Counters: cards stagger `y:60`, `rotateX:8`; count 0 → values with snap, once; red dots pulse.
- No pin. Reduced motion: no clip/parallax, counters show final values.

---

### 04 — Popular Games

**Primary node:** `30:85` · **Slug:** `popular` · **Band:** `#191919`, 1920 × 785

**Important nested nodes**

| Role | Node ID | Notes |
| --- | --- | --- |
| Popular root | `30:85` | 1920 × 785 at y1992 |
| Background | `28:61` | `#191919` |
| Content group | `30:84` | 1321 × 605 at x297 / y90 |
| Heading group | `28:64` | 454 × 100 at x866 / y25 |
| Heading | `28:62` | Barlow Condensed 600 / 38 / 0.07em, right |
| Red rule | `28:63` | 105 × 3 |
| Valorant group | `30:70` | 651 × 605 |
| Red organic shape | `28:65` | 651 × 390 at y215 |
| Valorant cutout | `30:68` | 493 × 605 at x69 |
| Trending art | `30:69` | 651 × 400 at x670 / y205 |
| Slider group | `30:82` | 40 × 100 at x1265 / y483 (relative) |
| Slide right | `30:75` / `30:73` / `30:71` | 40 × 40 circle + 20 px angle-right |
| Slide left | `30:76` / `30:77` / `30:80` | 40 × 40 circle + 20 px angle-left |

**Required assets — `/public/assets/popular/`**

| Asset | Node | Export |
| --- | --- | --- |
| Valorant cutout | `30:68` | `popular-valorant-cutout.webp` (transparent, 493 × 605; resolve via `get_design_context`) |
| Trending art | `30:69` | `popular-trending-game.webp` (651 × 400) |
| Red organic shape | `28:65` | `popular-red-shape.svg` (651 × 390, `#FF4655`) |
| Slide right | `30:75` | `popular-slide-right.svg` (40 × 40) |
| Slide left | `30:76` | `popular-slide-left.svg` (40 × 40) |

**Layout**
- Two overlapping 651 px columns: large cutout left, heading + artwork right.
- Heading right-aligned with 105 px red rule.
- Slider buttons at the far right, vertically centered on the artwork.
- Treat as a layered slider stage.

**GSAP / ScrollTrigger plan**
- Desktop pin 80–100% viewport, scrub the stage: cutout `y:-80 → 40`, red shape `scale:.92 → 1.08` / `rotate:-6 → 6`, right art `y:60 → -40`, heading `x:80 → 0`.
- Heading lines from right; red rule draws.
- Optional slider with `Observer` or `Draggable` + snap; buttons nudge ±6 px.
- Hover: cutout follows pointer up to 8 px; artwork 1.03.
- Reduced motion: unpinned stack, no parallax, no auto slider motion.

---

### 05 — Tournament / Live

**Primary node:** `33:28` · **Slug:** `tournament` · **Band:** `#121212`, 1920 × 1089.47

**Important nested nodes**

| Role | Node ID | Notes |
| --- | --- | --- |
| Tournament root | `33:28` | 1920 × 1089.47 at y2777 |
| Background | `31:86` | `#121212` |
| Content | `33:27` | 1320 × 909.47 at x300 / y90 |
| Heading group | `31:87` | 446 × 110 |
| Heading text | `31:88` | Oswald 600 / 38 / 0.07em |
| Red rule | `31:89` | 120 × 3 |
| Carousel rail | `32:144` | 1320 × 295 at y179 |
| Left card | `32:104` | 427 × 275.46 |
| Left image | `32:95` | 427 × 275.46 |
| Left content | `32:103` | 377 × 55 |
| Left title/studio | `32:96` / `32:97` | HORIZON ZERO / DAWN + Guerrilla Games |
| Left LIVE | `32:102` / `32:100` / `32:101` | Group + LIVE + 5 px red dot |
| Left play | `32:135` / `32:132` / `32:133` | 70 × 68.86 button + 22 px glyph |
| Center card | `32:125` | 426 × 295.13 |
| Center image | `32:117` | 426 × 295.13 |
| Center title/studio | `32:127` / `32:128` | LEAGUE OF / LEGENDS + Riot Games |
| Center LIVE | `32:129` / `32:130` / `32:131` | Group + LIVE + red dot |
| Center play | `32:140` / `32:141` / `32:142` | 70 × 68.86 + 22 px glyph |
| Right card | `32:105` | 427 × 275.46 |
| Right image | `32:116` | 427 × 275.46 |
| Right title/studio | `32:109` / `32:110` | PALADINS + Hi Rez Studios |
| Right LIVE | `32:111` / `32:112` / `32:113` | Group + LIVE + red dot |
| Right play | `32:136` / `32:137` / `32:138` | 70 × 68.86 + 22 px glyph |
| Match block | `33:26` | 1096 × 374 at x112 / y535 |
| PREVIOUS MATCHES | `32:145` | Barlow Condensed 500 / 25 / 0.09em |
| Match rows | `33:25` | 1096 × 295.6 |
| Top row/score | `33:23` / `33:21` | 9:12 |
| Team 1 | `33:3` / `32:146` / `33:2` / `32:149` / `32:148` | Panel + TEAM DELTA + logo |
| Team 2 | `33:8` / `32:147` / `33:7` / `33:5` / `33:6` | Panel + TEAM ALPHA + logo |
| Bottom row/score | `33:24` / `33:22` | 17:8 |
| Team 3 | `33:9` / `33:10` / `33:11` / `33:12` / `33:19` | Panel + TEAM DEVILS + logo |
| Team 4 | `33:14` / `33:15` / `33:16` / `33:18` / `33:20` | Panel + TEAM NINJA + logo |

**Required assets — `/public/assets/tournament/`**

| Asset | Node | Export |
| --- | --- | --- |
| Horizon stream | `32:95` | `stream-horizon.webp` (427 × 275; resolve via `get_design_context`) |
| League stream | `32:117` | `stream-league.webp` (426 × 295) |
| Paladins stream | `32:116` | `stream-paladins.webp` (427 × 275) |
| Play button | `32:135` / `32:136` / `32:140` | `play.svg` (70 × 68.86, reuse) |
| Play glyph | `32:133` / `32:138` / `32:142` | optional `play-glyph.svg` (22 × 21.64) |
| Team Delta logo | `32:148` | `team-delta.png` (100 × 98) |
| Team Alpha logo | `33:6` | `team-alpha.png` |
| Team Devils logo | `33:19` | `team-devils.png` |
| Team Ninja logo | `33:20` | `team-ninja.png` |
| Dark panel | `32:146` / `32:147` / `33:10` / `33:15` | CSS polygon preferred; optional SVG |

**Layout**
- Heading left; 3-card carousel with a featured center card 20 px taller.
- Match block centered at 1096 px; two rows of team panels + score.
- Add bottom scrims to stream cards for title legibility.

**GSAP / ScrollTrigger plan**
- Heading lines + red rule draw.
- Cards `y:80`, opacity 0, `rotationY:8`, stagger 0.12; center 1.04, sides 0.96.
- Optional desktop pin for a horizontal snap carousel; keyboard arrows and focus states.
- Play hover: scale .9 → 1 + expanding ring; click opens the video modal.
- Match rows slide from left/right; scores count up once.
- Reduced motion: no pin, fade only, final scores.

---

### 06 — Sale / Black Friday

**Primary node:** `40:67` · **Slug:** `sale` · **Band:** `#191919`, 1920 × 1463

**Important nested nodes**

| Role | Node ID | Notes |
| --- | --- | --- |
| Sale root | `40:67` | 1920 × 1463 at y3866 |
| Background | `33:29` | `#191919` |
| Content | `40:66` | 1320 × 1283 at x301 / y90 |
| Heading group | `33:30` | 449 × 100 at x1172 |
| Heading | `33:32` | Barlow Condensed 600 / 38 / 0.07em, right |
| Red rule | `33:31` | 105 × 3 |
| Cards grid | `38:2` | 1319 × 568 at y147 |
| Item 1 | `33:47` | 315 × 568 |
| Item 1 image | `33:33` | 315 × 430, 20% black overlay |
| Item 1 price block | `33:48` | 276 × 120 at y448 |
| Item 1 title/studio | `33:36` / `33:37` | Horizon Zero Dawn / Guerrilla Games |
| Item 1 price row | `33:46` | 141 × 30 |
| Item 1 badge | `33:38` / `33:40` | 40 × 30 red, -40% |
| Item 1 old/new | `33:41` / `33:42` / `33:44` | $19.99 struck / $7.99 |
| Item 1 plus badge | `71:5` / `71:2` / `71:3` | 30 × 30 circle + plus |
| Item 2 | `33:49` | 316 × 568 |
| Item 2 image | `33:88` | 315 × 430 |
| Item 2 price | `33:51` | 191 × 120 |
| Item 2 title/studio | `33:53` / `33:52` | Disciples: Liberation / Frima Studio |
| Item 2 price row | `33:54` / `33:55` / `33:56` / `33:57` / `33:58` / `33:59` / `33:60` / `33:61` | Badge/old/new |
| Item 3 | `33:62` | 315 × 568 |
| Item 3 image | `33:89` | 315 × 430; preview is Football Manager 2021 |
| Item 3 price | `33:64` | 276 × 120; text is duplicate Horizon |
| Item 3 internals | `33:65`–`33:74` | Badge/old/new |
| Item 4 | `33:75` | 315 × 568 |
| Item 4 image | `33:90` | 315 × 430; preview is UPDATE XII |
| Item 4 price | `33:77` | 172 × 120; text says Industries of Titan |
| Item 4 internals | `33:78`–`33:87` | Title/studio/price |
| Catalog | `40:65` | Build as section 07 |

**Required assets — `/public/assets/sale/`**

| Asset | Node | Export |
| --- | --- | --- |
| Horizon cover | `33:33` | `sale-horizon.webp` (315 × 430; resolve via `get_design_context`) |
| Disciples cover | `33:88` | `sale-disciples.webp` |
| Football Manager cover | `33:89` | `sale-football-manager.webp` (text mismatch) |
| UPDATE XII cover | `33:90` | `sale-update-xii.webp` (text mismatch) |
| Plus badge | `71:5` | `sale-plus-badge.svg` (30 × 30) |

**Layout**
- Right-aligned heading; 4-card grid 315 × 568, 20 px gaps.
- Cover 315 × 430; price block at y448.
- Price row: discount badge, struck old price, new price.
- Only item 1 has the plus badge; decide whether to repeat.
- Resolve item 3/4 image-vs-text mismatch before building.

**GSAP / ScrollTrigger plan**
- Heading lines from right; red rule draws.
- `ScrollTrigger.batch` on cards: `y:60`, opacity 0, clip `inset(100% 0 0 0) → 0`, stagger by row.
- Cover `scale:1.12 → 1` on enter.
- Hover: card -6 px, image 1.06, overlay lightens, price block -8 px, badge `rotate:-8` / `scale:1.06`, 1 px red edge.
- No pin. Reduced motion: simple fade, no clip, no hover transform.

---

### 07 — Catalog

**Primary node:** `40:65` · **Slug:** `catalog` · **Band:** nested inside Sale, `#212121` panel 1318 × 454 at y775

> Build as its own section and animation module, but mount it at the bottom of the Sale composition (`40:67`) because that is where it lives in Figma.

**Important nested nodes**

| Role | Node ID | Notes |
| --- | --- | --- |
| Catalog root | `40:65` | 1318 × 508 at y775 inside Sale |
| Label | `38:3` | “Hancok Games Catalog” |
| Panel group | `40:64` | 1318 × 454 at y54 |
| Panel background | `39:3` | `#212121` |
| Fanned images | `40:63` | 426 × 370 at x781 / y42 |
| Outer left | `40:58` | 209.59 × 305 at x0 / y39 |
| Outer right | `40:61` | 209.59 × 305 at x216.41 / y39 |
| Inner left | `40:60` | 219.34 × 330 at x37.04 / y20 |
| Inner right | `40:59` | 219.34 × 330 at x179.37 / y20 |
| Center | `40:62` | 258.33 × 370 at x91.63 / y0 |
| Text block | `39:57` | 603 × 278 at x44 / y45 |
| Body | `39:27` | Oswald 600 / 16, `#666` |
| Heading | `39:5` | Barlow Condensed 600 / 38, uppercase |
| Eyebrow | `39:4` | “Choose Your Favourite Game”, red |
| Browse All | `39:44` / `39:45` / `39:46` | 128 × 50, `#121212` |

**Required assets — `/public/assets/catalog/`**

| Asset | Node | Export |
| --- | --- | --- |
| Outer left | `40:58` | `catalog-outer-left.webp` (209.59 × 305; resolve via `get_design_context`) |
| Outer right | `40:61` | `catalog-outer-right.webp` |
| Inner left | `40:60` | `catalog-inner-left.webp` (219.34 × 330) |
| Inner right | `40:59` | `catalog-inner-right.webp` |
| Center | `40:62` | `catalog-center.webp` (258.33 × 370) |

**Layout**
- 1318 × 454 dark panel; copy left (603 px), fanned stack right (426 × 370).
- Fan order: outer-left, inner-left, center, inner-right, outer-right.
- Use CSS transforms for the stack; images are not physically cropped.

**GSAP / ScrollTrigger plan**
- Pin the catalog panel for ~60% of viewport on desktop.
- Fan-out: all five images start stacked at center (`x:0`, `rotation:0`, `scale:.9`), splay to final positions with 1.2 s stagger.
- Copy block slides from left; eyebrow/heading/body/button stagger.
- Button magnetic; card hover lifts and tilts toward pointer (max 4°).
- Reduced motion: show final fan immediately; no pin, no tilt.

---

### 08 — Store / Accessories

**Primary node:** `48:74` · **Slug:** `store` · **Band:** `#121212`, 1921 × 858

**Important nested nodes**

| Role | Node ID | Notes |
| --- | --- | --- |
| Store root | `48:74` | 1921 × 858 at y5329 |
| Background | `44:2` | `#121212` |
| Content rail | `48:73` | 1370 × 678 at x275 / y90 |
| Heading group | `44:3` | 446 × 110 at x300 |
| Heading | `44:4` | Oswald 600 / 38 / 0.07em |
| Red rule | `44:5` | 120 × 3 |
| Products rail | `46:63` | 1370 × 465 at y213 |
| Product 1 | `46:38` / `46:2` / `46:37` | 315 × 465 card + 240 × 419 content |
| Product 1 image/title | `46:20` / `46:21` | Gaming Controller |
| Product 1 price/cart | `46:3` / `46:31` | $95 / Add To Cart |
| Product 2 | `46:39` / `46:40` / `46:41` | 315 × 465 + 250 × 419 |
| Product 2 image/title | `46:60` / `46:43` | Gaming Keyboard |
| Product 2 price/cart | `46:45` / `46:44` | $95 / Add To Cart |
| Product 3 | `46:46` / `46:47` / `46:48` | 315 × 465 + 250 × 419 |
| Product 3 image/title | `46:62` / `46:50` | Gaming Monitor |
| Product 3 price/cart | `46:52` / `46:51` | $95 / Add To Cart |
| Product 4 | `46:53` / `46:54` / `46:55` | 315 × 465; reuses controller |
| Product 4 image/title | `46:56` / `46:57` | Gaming Controller |
| Product 4 price/cart | `46:59` / `46:58` | $95 / Add To Cart |
| Slider group | `46:64` | 1370 × 56 at y212 |
| Slide right | `46:65` / `46:66` / `46:67` | 50 × 50 circle + 20 px angle-right |
| Slide left | `46:69` / `46:70` / `46:71` | 50 × 50 circle + 20 px angle-left |

**Required assets — `/public/assets/store/`**

| Asset | Node | Export |
| --- | --- | --- |
| Controller | `46:20` | `store-controller.webp` (240 × 240; resolve via `get_design_context`) |
| Keyboard | `46:60` | `store-keyboard.webp` (250 × 250) |
| Monitor | `46:62` | `store-monitor.webp` (250 × 250) |
| Product 4 | `46:56` | reuses `store-controller.webp`; flag duplicate |
| Slide right | `46:65` | `store-slide-right.svg` (50 × 50) |
| Slide left | `46:69` | `store-slide-left.svg` (50 × 50) |
| Rail | `46:64` | CSS line; optional `store-slider-rail.svg` |

**Layout**
- 1370 px rail with 25 px inner padding; heading at x300.
- 4 cards 315 × 465, 20 px gaps, starting y213.
- Card: price top, 240/250 image, title, red add-to-cart.
- Implement as a horizontal slider with arrows.

**GSAP / ScrollTrigger plan**
- Heading + red rule reveal.
- Cards batch `y:80`, opacity 0, stagger 0.08; image `scale:1.08 → 1`.
- `Draggable` + `InertiaPlugin` rail: type x, snap 335 px, infinite wrap, arrows tween by one pitch; progress line.
- Hover: card -8 px, image 1.05, price shift, add-to-cart underline draw.
- Add-to-cart: label morphs to “ADDED”, red dot flies toward the nav/cart target, reset after 1.2 s.
- Reduced motion: no inertia, no hover transform; arrows still work.

---

### 09 — Team

**Primary node:** `54:80` · **Slug:** `team` · **Band:** `#191919`, 1920 × 1236

**Important nested nodes**

| Role | Node ID | Notes |
| --- | --- | --- |
| Team root | `54:80` | 1920 × 1236 at y6183 |
| Background | `49:76` | `#191919` |
| Content | `54:79` | 1320 × 1036 at x300 / y100 |
| Heading group | `54:2` | 498 × 99.62 at x1122 |
| Heading | `54:4` | Barlow Condensed 600 / 38 / 0.07em, right |
| Red rule | `54:3` | 105 × 3 |
| Team grid | `54:78` | 1320 × 886.58 at y149.42 |
| Team 1 card/image | `54:35` / `54:5` | 650 × 428.35 |
| Team 1 details | `54:34` / `54:6` | 650 × 212.18 glass 38% |
| Team 1 content | `54:33` / `54:31` | 562 × 142.45 |
| Team 1 title/body | `54:8` / `54:9` | Paladins + copy |
| Team 1 Know more | `54:10` / `54:11` / `54:13` | 105 × 32.66 red |
| Team 1 socials | `54:14` | 145 × 34.87 |
| Facebook | `54:15` / `54:16` / `54:17` | 35 × 34.86 |
| LinkedIn | `54:19` / `54:20` / `54:21` | 35 × 34.86 |
| Twitter | `54:23` / `54:24` / `54:25` | 35 × 34.86 |
| Team 2 card/image | `54:36` / `54:60` | 650 × 428.35 |
| Team 2 title bar | `54:64` / `54:61` / `54:63` | 650 × 89.65 glass 29%, CS:GO |
| Team 3 card/image | `54:67` / `54:66` | 650 × 428.35 at y458.23 |
| Team 3 title bar | `54:69` / `54:70` / `54:71` | DOTA 2 |
| Team 4 card/image | `54:72` / `54:77` | 650 × 428.35 |
| Team 4 title bar | `54:74` / `54:75` / `54:76` | VALORANT |

**Required assets — `/public/assets/team/`**

| Asset | Node | Export |
| --- | --- | --- |
| Paladins team | `54:5` | `team-paladins.webp` (650 × 428; resolve via `get_design_context`) |
| CS:GO team | `54:60` | `team-csgo.webp` |
| DOTA 2 team | `54:66` | `team-dota2.webp` |
| VALORANT team | `54:77` | `team-valorant.webp` |
| Social row | `54:14` | `team-socials.svg` (145 × 34.87) |
| Social glyphs | `54:17` / `54:21` / `54:25` | optional individual 20 px SVGs |

**Layout**
- Right-aligned heading + 2 × 2 grid of 650 × 428.35 cards.
- Column gap 20 px; row gap ≈30 px.
- Card 1 is the expanded reference state; cards 2–4 show only the 89.65 px title bar.
- Hover/focus expands 89.65 → 212.18 panel. One open at a time; card 1 open by default on desktop; tap toggles on touch.

**GSAP / ScrollTrigger plan**
- Heading from right + rule draw.
- Cards clip reveal and stagger; images parallax `yPercent:-8 → 8`.
- Expansion with `Flip` or height/y plus content `autoAlpha`; stagger title, copy, button, socials.
- Hover: image 1.04, bar slides up, red accent.
- Socials stagger in when a card opens; icon hover lifts and turns red.
- Reduced motion: no parallax; expansion is instant/0.01 s.

---

### 10 — FAQ

**Primary node:** `57:8` · **Slug:** `faq` · **Band:** `#121212`, 1920 × 826

**Important nested nodes**

| Role | Node ID | Notes |
| --- | --- | --- |
| FAQ root | `57:8` | 1920 × 826 at y7393 |
| Background | `56:3` | `#121212` |
| Content | `57:7` | 1322 × 571 at x299 / y55 |
| Heading group | `56:4` | 493 × 110 |
| Heading text | `56:5` | Barlow Condensed 600 / 38 / 0.1em; metadata name is mislabeled “WE PROVIDE ALL GAMING ACCESORIES” |
| Red rule | `56:6` | 128.88 × 3 |
| FAQ grid | `57:6` / `57:2` | 1322 × 369 at y202 |
| Item 1 | `56:21` | 539 × 109 at x300 / y7650 |
| Item 1 left | `56:11` | 427 × 109 at x412 |
| Item 1 answer/question | `56:10` / `56:9` | Answer + “HOW TO DOWNLOAD THE GAME ?” |
| Item 1 badge | `56:20` / `56:7` / `56:8` | 70 × 70 red + “1” |
| Item 2 | `56:29` | 539 × 109 at x1081 |
| Item 2 left/answer/question | `56:30` / `56:31` / `56:32` | Age restrictions |
| Item 2 badge | `56:33` / `56:34` / `56:35` | 70 × 70 + “2” |
| Item 3 | `56:36` | 539 × 109 at y7910 |
| Item 3 left/answer/question | `56:37` / `56:38` / `56:39` | Become a team member |
| Item 3 badge | `56:40` / `56:41` / `56:42` | 70 × 70 + “3” |
| Item 4 | `56:43` | 539 × 109 at x1082 / y7910 |
| Item 4 left/answer/question | `56:44` / `56:45` / `56:46` | Rewards for winners |
| Item 4 badge | `56:47` / `56:48` / `56:49` | 70 × 70 + “4” |
| Vertical divider | `57:4` | 1 × 369 at x960 |
| Horizontal divider | `57:5` | 1320 × 1 at y7834 |

**Required assets — `/public/assets/faq/`**
- No raster or SVG exports. The 70 × 70 red badges, heading rule, and 1 px dividers are CSS.
- No expand/collapse icon exists; use the numbered badge as the toggle control.

**Layout**
- 2 × 2 grid with a 242 px column gutter and 151 px row gap.
- Each item: 70 px badge left, question offset 112 px, answer below.
- Item 1 is the open/active reference state.
- Dividers are absolutely positioned.

**GSAP / ScrollTrigger plan**
- Heading lines + red rule draw; items stagger `y:30`; dividers draw.
- Accordion with `Flip`: toggle open, `Flip.from` height auto; badge rotates 90° / scale 1.08; question white → red; answer lines stagger.
- One item open at a time; item 1 open by default on desktop.
- Keyboard: button semantics, `aria-expanded`, `aria-controls`, Enter/Space, focus-visible.
- Reduced motion: instant open/close.

---

### 11 — Newsletter CTA

**Primary node:** `59:11` · **Slug:** `newsletter` · **Band:** red `#FF4655` bar 1320 × 165 at x299 / y8136

> Nested inside the Footer group (`62:2`) and overlaps the FAQ bottom by 83 px. Build as its own section/animation module, mounted at the top of the footer composition.

**Important nested nodes**

| Role | Node ID | Notes |
| --- | --- | --- |
| Newsletter root | `59:11` | 1320 × 165 |
| Red bar | `57:13` | `#FF4655` |
| Copy | `58:2` | 725 × 96 at x30 / y35, Barlow Condensed 600 / 40, uppercase |
| Form group | `59:10` | 409 × 40 at x895 / y67 |
| Email field | `59:9` / `59:4` | 409 × 40, white pill, radius 30 |
| Placeholder | `59:5` | “your Email”, Barlow Condensed 500 / 16, `#666` |
| Subscribe button | `59:8` / `59:6` | 117 × 40, `#191919` pill |
| Button label | `59:7` | “SUBSCRIBE” |

**Required assets — `/public/assets/newsletter/`**
- No raster or SVG exports. Bar, pill, button, and focus ring are CSS.

**Layout**
- Two-column red bar: 725 px copy left, 409 × 40 pill form right.
- Preserve the 83 px overlap with the FAQ/footer boundary.
- Use a real `<form>`, visually hidden label, email input, submit button, and validation states.

**GSAP / ScrollTrigger plan**
- Bar reveals with clip-path/scaleY from bottom; copy and form slide in stagger 0.08.
- Optional scrub `y:-20` on the bar.
- Input focus: white pill ring + placeholder lift; no layout shift.
- Magnetic submit; success morphs to “SUBSCRIBED”, bar sweep, reset after 2 s.
- Connect to `POST /api/subscribe`; handle 202 and 422.
- Reduced motion: opacity reveal, no scrub, no magnetic follow.

---

### 12 — Footer

**Primary node:** `62:2` · **Slug:** `footer` · **Band:** `#191919`, 1920 × 545; background starts at y8219

**Important nested nodes**

| Role | Node ID | Notes |
| --- | --- | --- |
| Footer root | `62:2` | 1920 × 545 at y8136 |
| Background | `57:9` | `#191919`, 1920 × 462 at y83 |
| Footer inner | `60:75` | 1321 × 475 at x299 |
| Newsletter bar | `59:11` | Section 11; overlaps top |
| Footer content | `60:74` | 1320 × 280 at y195 |
| Brand column | `60:49` | 451 × 258 at x300 |
| Brand copy | `60:12` | Oswald 400 / 16 uppercase, `#666` |
| Logo | `57:10` / `57:11` / `57:12` | 124 × 42 + 9 px red dot |
| Social row | `60:31` | 230 × 51 at y207 |
| Facebook | `60:32` / `60:33` / `60:34` | 50 × 50 circle + 28.57 px glyph |
| LinkedIn | `60:36` / `60:37` / `60:38` | 50 × 50 + glyph |
| Twitter | `60:40` / `60:41` / `60:42` | 50 × 50 + glyph |
| Instagram | `60:44` / `60:45` / `60:46` | 50 × 50 + glyph |
| Links column | `60:56` / `60:55` | 69 × 246 at x858 |
| Links header/items | `60:50` / `60:51`–`60:54` | LINKS + Home/About/Tournament/Contact |
| Teams column | `60:57` / `60:58` | 66 × 246 at x1082 |
| Teams header/items | `60:63` / `60:59`–`60:62` | TEAMS + PALADINS/CS:GO/DOTA 2/VALORANT |
| Gallery column | `60:73` | 315 × 269 at x1305 |
| Gallery label/grid | `60:72` / `60:71` | GALLERY + 3 × 2 grid |
| Gallery images | `60:64`, `60:65`, `60:66`, `60:68`, `60:69`, `60:70` | 102 × 102 |

**Required assets — `/public/assets/footer/`**

| Asset | Node | Export |
| --- | --- | --- |
| Gallery 1 | `60:64` | `gallery-01.webp` (102 × 102; resolve via `get_design_context`) |
| Gallery 2 | `60:65` | `gallery-02.webp` |
| Gallery 3 | `60:66` | `gallery-03.webp` |
| Gallery 4 | `60:68` | `gallery-04.webp` |
| Gallery 5 | `60:69` | `gallery-05.webp` |
| Gallery 6 | `60:70` | `gallery-06.webp` |
| Social row | `60:31` | `footer-socials.svg` (230 × 51) |
| Social glyphs | `60:34` / `60:38` / `60:42` / `60:46` | optional individual 28.57 px SVGs |
| Logo | `57:10` | `logo-hancok.svg`; HTML/CSS acceptable |

**Layout**
- Four-column footer: brand 451, links 69 at x858, teams 66 at x1082, gallery 315 at x1305.
- Gallery is 3 × 2 with 102 px thumbs and ~4–5 px gaps.
- Newsletter bar overlaps the top by 83 px; background begins below it.
- Links 54 px pitch; active item white, inactive `#666`.

**GSAP / ScrollTrigger plan**
- Columns y:30/opacity stagger; gallery thumbs scale .8 → 1 with center-distance stagger.
- Gallery hover: scale 1.06 + subtle tilt; social icons lift and turn red.
- Logo dot slow pulse; divider lines draw.
- Optional small scrub parallax on gallery thumbs (±6 px).
- Reduced motion: simple fade, no stagger distance, no pulse.

---

### 13 — Copyright

**Primary node:** `62:9` · **Slug:** `copyright` · **Band:** `#191919`, 1920 × 99

**Important nested nodes**

| Role | Node ID | Notes |
| --- | --- | --- |
| Copyright root | `62:9` | 1920 × 99 at y8681 |
| Background | `62:3` | `#191919` |
| Top divider | `62:6` | 1320 × 1 at x299 / y25, `#666666` |
| Copyright text | `62:7` | 276 × 24 at x822 / y50, Barlow Condensed 400 / 20 |

**Required assets — `/public/assets/copyright/`**
- No raster or SVG exports. Divider and text are CSS/HTML.
- Render `Themebea.` as a red inline span; replace 2021 with the current year unless fidelity is requested.

**Layout**
- Full-width dark bar with a centered 1320 px divider and centered text.
- Keep visually connected to the footer background.

**GSAP / ScrollTrigger plan**
- Divider `scaleX:0 → 1`; text fades up 8 px.
- `Themebea.` hover color shift; no scroll pin.
- Reduced motion: static.

---

## Cross-section notes

### Nested sections
- **07 Catalog** lives inside the Sale group (`40:67`). Build it as its own section/animation module, but mount it at the bottom of the Sale composition.
- **11 Newsletter CTA** lives inside the Footer group (`62:2`) and overlaps the FAQ by 83 px. Build it as its own section/animation module, but mount it at the top of the footer composition and preserve the overlap.
- Section 06 should leave space for 07; section 12 should leave space for 11. Do not duplicate these nested blocks.

### Shared assets and components
- `arrow-double-right` is used in the hero CTA and About CTA (`11:35`, `25:128`). Start with per-section copies; promote to `/public/assets/shared/` only if three or more sections need it.
- `check` (`24:3`) is used six times inside About; one SVG is enough.
- `play` (`32:135`, `32:136`, `32:140`) is the same button; export once, plus the 22 × 21.64 glyph (`32:133`/`32:138`/`32:142`).
- Social rows are separate designs: hero `15:2` (4 icons), team `54:14` (3 icons), footer `60:31` (4 icons). Use the individual icon nodes when exporting.
- Logo appears in the navbar (`8:4`) and footer (`57:10`); build one reusable partial when the second instance is needed.
- Heading rules, red dots, glass overlays, dividers, and badges are CSS, not exports.
- `get_design_context` returns temporary asset URLs that expire after ~7 days. Download each one immediately; never commit or ship the temporary URL.
- Duplicate/mismatched Figma imagery: Store product 4 reuses the controller (`46:20`/`46:56`); Sale item 3 text duplicates Horizon while the preview shows Football Manager 2021 (`33:89`); Sale item 4 text says Industries of Titan while the preview shows UPDATE XII (`33:90`).

### Responsive interpretation
No mobile or tablet frames exist. Use these derived breakpoints:
- `≥1440`: full 1320/1370 container, 4-column grids, desktop pins.
- `1200–1439`: same container, reduce display type slightly.
- `1024–1199`: 2-column sale/store grids, team still 2 × 2, no heavy pins.
- `768–1023`: 2-column cards, stacked About, nav drawer, carousel swipe.
- `≤767`: single-column cards, stacked FAQ, simplified team expansion, 16 px body minimum, 44 px touch targets.

### Accessibility baseline
- `#666666` on dark bands fails AA for small text. Use `--text-muted-accessible` (`#8A8A8A`) for body copy; reserve `#666` for large/metadata.
- White on `#FF4655` is only ~3.36:1. Use dark text on red for small labels or `--color-accent-strong` (`#D93A47`).
- Add focus-visible states to every interactive element.
- Add ARIA and keyboard behavior to nav, sliders, FAQ accordion, team expansion, and newsletter form.
- Keep the skip link and all headings in a logical document outline.

### Content decisions before each section
- Fix or preserve Figma copy: “Tornament”, “Bigghe(st)”, “Accesories”, “Sponsers”, “LIVE STREAMIN”, “your Email”, “© 2021”.
- Replace lorem ipsum with approved Hancok copy or keep as placeholder.
- Resolve the Sale item 3/4 text-vs-art mismatch and the FAQ heading metadata mislabel.
- Decide whether sliders are functional or visual-only.
- Decide whether play buttons open a modal, an external link, or do nothing.
- Confirm the newsletter endpoint before wiring the form.

### Figma access note
The official Figma MCP server is reachable through `create_session` + `get_metadata` / `get_design_context`. `get_design_context` returns temporary asset URLs that expire after ~7 days; download immediately into `/public/assets/<section-slug>/`. If a query fails or rate-limits, continue from the node IDs recorded here and note the limitation in the section report. Do not query the entire file again for a single section.

### Build order
Follow the checklist exactly. The first unchecked section is always the only section to build. After it is built and verified, mark it `- [x]` and stop.