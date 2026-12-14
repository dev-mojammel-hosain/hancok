import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { isReducedMotion } from './config.js';

const registry = new Map();
let refreshScheduled = false;

function resolveRoot(root) {
  if (typeof root === 'string') {
    return document.querySelector(root);
  }

  if (root instanceof Element) {
    return root;
  }

  return null;
}

export function scheduleRefresh() {
  if (refreshScheduled || typeof window === 'undefined') {
    return;
  }

  refreshScheduled = true;

  window.requestAnimationFrame(() => {
    refreshScheduled = false;
    ScrollTrigger.refresh();
  });
}

/**
 * Registers every animation for one section inside an isolated
 * `gsap.context()`. Selectors are automatically scoped to the section root.
 *
 * @param {string} name
 * @param {{ root?: string | Element, setup: (api: object) => void }} options
 */
export function registerSection(name, options = {}) {
  if (!name) {
    throw new Error('[hancok:motion] A section name is required.');
  }

  const { root, setup } = options;
  const element = resolveRoot(root ?? `[data-section="${name}"]`);

  if (!element) {
    return null;
  }

  unregisterSection(name);

  let context;

  try {
    context = gsap.context((self) => {
      setup?.({
        name,
        root: element,
        gsap,
        ScrollTrigger,
        self,
        reduced: isReducedMotion(),
        select: gsap.utils.selector(element),
      });
    }, element);
  } catch (error) {
    context?.revert();
    throw error;
  }

  const record = {
    name,
    root: element,
    context,
    destroy() {
      context.revert();
      registry.delete(name);
    },
  };

  registry.set(name, record);
  scheduleRefresh();

  return record;
}

export function unregisterSection(name) {
  const record = registry.get(name);

  if (record) {
    record.destroy();
  }
}

export function getSection(name) {
  return registry.get(name) ?? null;
}

export function destroyAllSections() {
  for (const record of [...registry.values()]) {
    record.destroy();
  }
}

export function refreshScroll() {
  ScrollTrigger.refresh();
}
