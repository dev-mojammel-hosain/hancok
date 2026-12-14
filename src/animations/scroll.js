import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const ANCHOR_OFFSET = -96;

/**
 * Window-mode Lenis + ScrollTrigger integration.
 *
 * Lenis scrolls the window natively, so ScrollTrigger does not need a
 * scrollerProxy here. The proxy helper below is exported for a future
 * wrapper-based implementation (a fixed `#smooth-wrapper` with transformed
 * content), which is the only case where a proxy is required.
 */
export function createSmoothScroll(options = {}) {
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.2,
    syncTouch: false,
    autoRaf: false,
    ...options,
  });

  const onScroll = () => ScrollTrigger.update();
  const raf = (time) => lenis.raf(time * 1000);
  const onRefresh = () => lenis.resize();

  lenis.on('scroll', onScroll);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  ScrollTrigger.addEventListener('refresh', onRefresh);

  const onClick = (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const link = event.target.closest('a[href^="#"]');

    if (
      !link ||
      link.closest('[data-lenis-prevent]') ||
      link.dataset.noSmooth !== undefined
    ) {
      return;
    }

    const hash = link.getAttribute('href');

    if (!hash || hash === '#') {
      return;
    }

    const target = document.querySelector(hash);

    if (!target) {
      return;
    }

    event.preventDefault();
    lenis.scrollTo(target, {
      offset: ANCHOR_OFFSET,
      duration: 1.2,
    });

    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1');
    }

    target.focus({ preventScroll: true });
    window.history.pushState(null, '', hash);
  };

  document.addEventListener('click', onClick);

  return {
    lenis,
    stop: () => lenis.stop(),
    start: () => lenis.start(),
    resize: () => lenis.resize(),
    scrollTo: (target, scrollOptions = {}) =>
      lenis.scrollTo(target, {
        offset: ANCHOR_OFFSET,
        duration: 1.2,
        ...scrollOptions,
      }),
    get velocity() {
      return lenis.velocity;
    },
    get progress() {
      return lenis.progress;
    },
    destroy() {
      document.removeEventListener('click', onClick);
      ScrollTrigger.removeEventListener('refresh', onRefresh);
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(raf);
      lenis.destroy();
    },
  };
}

/**
 * Opt-in ScrollTrigger proxy for a custom Lenis wrapper.
 * Not used by the default window-mode setup.
 */
export function createScrollerProxy(scroller, lenis, options = {}) {
  const { pinType = 'transform' } = options;

  ScrollTrigger.scrollerProxy(scroller, {
    scrollTop(value) {
      if (arguments.length) {
        lenis.scrollTo(value, { immediate: true });
      }

      return lenis.scroll;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType,
  });

  const onRefresh = () => lenis.resize();

  lenis.on('scroll', ScrollTrigger.update);
  ScrollTrigger.addEventListener('refresh', onRefresh);
  ScrollTrigger.refresh();

  return () => {
    ScrollTrigger.removeEventListener('refresh', onRefresh);
    ScrollTrigger.scrollerProxy(scroller, {});
  };
}
