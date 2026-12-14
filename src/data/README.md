# Data

Repeatable section content lives here as JSON so Nunjucks partials stay
markup-only and sections can be tested with different content.

Planned files:

- `site.json` — navigation, footer links, social links, newsletter copy.
- `games.json` — tournament streams and sale cards.
- `products.json` — store accessories.
- `teams.json` — team cards, game labels, social links.
- `faqs.json` — questions, answers, and default open item.

Rules:

- Keep text and image paths in data, not in section markup.
- Use stable `id` values for GSAP `data-*` hooks and analytics.
- Image paths point at `src/assets/images/<section>/...`.
- No HTML strings; markup belongs in the Nunjucks partials.
