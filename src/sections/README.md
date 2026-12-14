# Sections

Each Figma section gets one isolated folder, numbered in page order:

```text
sections/
  01-navbar/
    navbar.njk
    _navbar.scss
    navbar.js
  02-hero/
    ...
```

## Rules

- The section root carries `data-section="<kebab-name>"` and a `s-<name>` class.
- `*.njk` contains only that section's markup and includes shared components.
- `_*.scss` is scoped to the section root class. No global selectors.
- `*.js` exports `init()` and `destroy()` and registers its motion through
  `motion.registerSection(name, { root, setup })`.
- All selectors and ScrollTriggers live inside the section's `gsap.context()`.
- Section content that repeats (games, products, teams, FAQs) comes from
  `src/data/*.json`.
- No section imports another section's styles or animation module.
