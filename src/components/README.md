# Components

Shared UI atoms used by multiple sections:

- `button` — primary, dark, small red, text, and subscribe pill variants.
- `section-heading` — display heading plus the 3 px red rule.
- `price-tag` — discount badge, struck price, current price.
- `social-row` — hero, team, and footer social icon groups.
- `slider-arrow` — 40 × 100 and rail-width arrow layers.
- `icon` — SVG sprite helper.
- `video-modal` — placeholder for play-button actions.

Each component owns its `.njk` partial, `_component.scss`, and optional `js`
module. Components must not depend on any section folder.
