import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import {
  DISTANCE,
  DURATION,
  EASE,
  MOTION_QUERY,
  STAGGER,
  isReducedMotion,
} from './config.js';
import {
  destroyAllSections,
  getSection,
  refreshScroll,
  registerSection,
  scheduleRefresh,
  unregisterSection,
} from './context.js';
import { createScrollerProxy, createSmoothScroll } from './scroll.js';
import { initNavbar } from './navbar.js';
import { initHero } from './hero.js';
import { initAbout } from './about.js';
import { initPopular } from './popular.js';
import { initTournament } from './tournament.js';
import { initSale } from './sale.js';
import { initCatalog } from './catalog.js';
import { initStore } from './store.js';
import { initTeam } from './team.js';
import { initFaq } from './faq.js';
import { initNewsletter } from './newsletter.js';
import { initFooter } from './footer.js';
import { initCopyright } from './copyright.js';
import './effects.js';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: EASE.out, duration: DURATION.base });
ScrollTrigger.config({ ignoreMobileResize: true });

let smoothScroll = null;
let mediaQuery = null;
let onMotionPreferenceChange = null;
let booted = false;

export const motion = {
  gsap,
  ScrollTrigger,
  EASE,
  DURATION,
  STAGGER,
  DISTANCE,

  registerSection,
  unregisterSection,
  getSection,
  destroyAllSections,
  refresh: refreshScroll,
  scheduleRefresh,
  createScrollerProxy,
  isReducedMotion,

  get lenis() {
    return smoothScroll?.lenis ?? null;
  },

  get reducedMotion() {
    return isReducedMotion();
  },

  scrollTo(target, options = {}) {
    return smoothScroll?.scrollTo(target, options);
  },

  stopScroll() {
    smoothScroll?.stop();
  },

  startScroll() {
    smoothScroll?.start();
  },

  destroy() {
    destroyAllSections();

    smoothScroll?.destroy();
    smoothScroll = null;

    if (mediaQuery && onMotionPreferenceChange) {
      mediaQuery.removeEventListener('change', onMotionPreferenceChange);
    }

    mediaQuery = null;
    onMotionPreferenceChange = null;
    booted = false;

    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    ScrollTrigger.clearScrollMemory();
  },
};

/**
 * Boots the global motion layer exactly once.
 * Section modules register themselves afterwards through `motion`.
 */
export function initMotion() {
  if (booted) {
    return motion;
  }

  booted = true;

  if (!isReducedMotion()) {
    smoothScroll = createSmoothScroll();
  }

  mediaQuery = window.matchMedia(MOTION_QUERY.reduced);

  onMotionPreferenceChange = (event) => {
    if (event.matches) {
      smoothScroll?.destroy();
      smoothScroll = null;
      scheduleRefresh();
      return;
    }

    if (!smoothScroll) {
      smoothScroll = createSmoothScroll();
      scheduleRefresh();
    }
  };

  mediaQuery.addEventListener('change', onMotionPreferenceChange);

  initNavbar(motion);
  initHero(motion);
  initAbout(motion);
  initPopular(motion);
  initTournament(motion);
  initSale(motion);
  initCatalog(motion);
  initStore(motion);
  initTeam(motion);
  initFaq(motion);
  initNewsletter(motion);
  initFooter(motion);
  initCopyright(motion);

  document.querySelectorAll('img').forEach((image) => {
    if (!image.complete) {
      image.addEventListener('load', scheduleRefresh, { once: true });
    }
  });

  window.addEventListener('load', refreshScroll, { once: true });

  if (document.fonts?.ready) {
    document.fonts.ready.then(refreshScroll).catch(() => {});
  }

  ScrollTrigger.refresh();

  return motion;
}

export { gsap, ScrollTrigger };
export { EASE, DURATION, STAGGER, DISTANCE, isReducedMotion };
