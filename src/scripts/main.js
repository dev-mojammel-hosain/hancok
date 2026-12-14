import '../styles/global.css';
import '../styles/preloader.css';
import '../styles/sections/navbar.css';
import '../styles/sections/hero.css';
import '../styles/sections/about.css';
import '../styles/sections/popular.css';
import '../styles/sections/tournament.css';
import '../styles/sections/sale.css';
import '../styles/sections/catalog.css';
import '../styles/sections/store.css';
import '../styles/sections/team.css';
import '../styles/sections/faq.css';
import '../styles/sections/newsletter.css';
import '../styles/sections/footer.css';
import '../styles/sections/copyright.css';
import { initMotion, motion } from '../animations/index.js';

async function boot() {
  document.documentElement.dataset.motion = 'booting';

  try {
    if (document.fonts?.ready) {
      // Never let a slow font request block the motion layer indefinitely.
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 3000)),
      ]);
    }

    const preloader = document.querySelector('[data-preloader]');
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (preloader) {
      if (prefersReducedMotion) {
        document.documentElement.classList.add('is-preloaded');
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 750));
        document.documentElement.classList.add('is-preloaded');
      }
    }

    initMotion();

    await new Promise((resolve) => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(resolve);
      });
    });

    motion.refresh();

    document.documentElement.dataset.motion = 'ready';
    document.documentElement.classList.add('is-ready');

    window.__HANCOK_MOTION__ = motion;
    window.__HANCOK_READY__ = true;
    window.dispatchEvent(
      new CustomEvent('hancok:ready', { detail: { motion } }),
    );
  } catch (error) {
    console.error('[hancok] Motion boot failed.', error);

    document.documentElement.classList.add('is-preloaded');
    document.documentElement.dataset.motion = 'fallback';
    window.__HANCOK_MOTION__ = motion;
    window.__HANCOK_READY__ = true;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    motion.destroy();
  });
}
