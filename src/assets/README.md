# Assets

```text
assets/
  fonts/       Self-hosted WOFF2 fallback (Google Fonts import is active)
  icons/       SVG source files for the sprite
  images/
    hero/
    about/
    popular/
    tournament/
    sale/
    catalog/
    store/
    teams/
    gallery/
```

Naming: `<section>-<subject>-<variant>.<ext>`, lowercase kebab-case.

Image delivery: AVIF/WebP with a JPEG fallback, 1× and 2× sources. The hero is
preloaded; every below-the-fold image is lazy-loaded. All images need explicit
`width`/`height` and alt text.
