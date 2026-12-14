import { isReducedMotion } from './config.js';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function initNavbar(motion) {
  const controller = new AbortController();
  const { signal } = controller;

  const record = motion.registerSection('navbar', {
    root: '[data-section="navbar"]',
    setup({ gsap, ScrollTrigger, root, select }) {
      const bar = root.querySelector('[data-navbar-bar]');
      const toggle = root.querySelector('[data-navbar-toggle]');
      const drawer = root.querySelector('[data-navbar-drawer]');
      const introItems = select('[data-navbar-intro]');
      const drawerContent = drawer
        ? drawer.querySelectorAll(
            '.s-navbar__drawer-label, .s-navbar__drawer-links a, .s-navbar__drawer-signin',
          )
        : [];
      const state = { open: false };

      if (!bar || !toggle || !drawer) {
        return;
      }

      const getFocusable = () =>
        [...drawer.querySelectorAll(FOCUSABLE)].filter(
          (element) => element.offsetParent !== null,
        );

      const openMenu = () => {
        if (state.open) {
          return;
        }

        state.open = true;
        drawer.hidden = false;
        root.classList.remove('is-hidden');
        gsap.set(bar, { yPercent: 0 });
        toggle.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Close menu');

        if (motion.lenis) {
          motion.stopScroll();
        } else {
          document.documentElement.classList.add('is-navbar-open');
        }

        if (isReducedMotion()) {
          gsap.set(drawer, { clipPath: 'none' });
          getFocusable()[0]?.focus({ preventScroll: true });
        } else {
          gsap.set(drawer, { clipPath: 'circle(0% at 92% 7%)' });
          gsap.to(drawer, {
            clipPath: 'circle(150% at 92% 7%)',
            duration: 0.65,
            ease: 'power4.inOut',
          });
          gsap.from(drawerContent, {
            y: 24,
            opacity: 0,
            duration: 0.5,
            stagger: 0.055,
            delay: 0.12,
            ease: 'power3.out',
          });
          gsap.delayedCall(0.15, () => {
            if (state.open) {
              getFocusable()[0]?.focus({ preventScroll: true });
            }
          });
        }
      };

      const closeMenu = ({ restoreFocus = true, immediate = false } = {}) => {
        if (!state.open) {
          return;
        }

        state.open = false;
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');

        const finish = () => {
          drawer.hidden = true;
          gsap.set(drawer, { clearProps: 'clipPath' });

          if (motion.lenis) {
            motion.startScroll();
          } else {
            document.documentElement.classList.remove('is-navbar-open');
          }

          if (restoreFocus) {
            toggle.focus({ preventScroll: true });
          }
        };

        if (immediate || isReducedMotion()) {
          finish();
          return;
        }

        gsap.to(drawer, {
          clipPath: 'circle(0% at 92% 7%)',
          duration: 0.45,
          ease: 'power3.inOut',
          onComplete: finish,
        });
      };

      const toggleMenu = () => {
        if (state.open) {
          closeMenu();
        } else {
          openMenu();
        }
      };

      const onKeydown = (event) => {
        if (!state.open) {
          return;
        }

        if (event.key === 'Escape') {
          event.preventDefault();
          closeMenu();
          return;
        }

        if (event.key !== 'Tab') {
          return;
        }

        const focusable = getFocusable();
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (!first || !last) {
          return;
        }

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      };

      const onDrawerClick = (event) => {
        if (!(event.target instanceof Element)) {
          return;
        }

        if (event.target === drawer) {
          closeMenu();
          return;
        }

        const link = event.target.closest('[data-navbar-close]');

        if (link) {
          const href = link.getAttribute('href');
          const target =
            href && href.startsWith('#')
              ? document.querySelector(href)
              : null;

          closeMenu({ restoreFocus: !target });
        }
      };

      const desktopQuery = window.matchMedia('(min-width: 1024px)');

      toggle.addEventListener('click', toggleMenu, { signal });
      drawer.addEventListener('click', onDrawerClick, { signal });
      document.addEventListener('keydown', onKeydown, { signal });
      desktopQuery.addEventListener(
        'change',
        (event) => {
          if (event.matches) {
            closeMenu({ restoreFocus: false, immediate: true });
          }
        },
        { signal },
      );

      root.addEventListener(
        'focusin',
        () => {
          root.classList.remove('is-hidden');
          gsap.set(bar, { yPercent: 0 });
        },
        { signal },
      );

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 80,
        end: 'max',
        onToggle: (self) => {
          root.classList.toggle('is-scrolled', self.isActive);
        },
      });

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const intro = gsap.from(introItems, {
          y: -14,
          autoAlpha: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.035,
          delay: 0.05,
        });

        const setY = gsap.quickTo(bar, 'yPercent', {
          duration: 0.35,
          ease: 'power2.out',
        });

        const hideTrigger = ScrollTrigger.create({
          trigger: document.documentElement,
          start: 120,
          end: 'max',
          onUpdate: (self) => {
            if (state.open) {
              setY(0);
              return;
            }

            const shouldHide = self.direction === 1 && self.scroll() > 120;
            setY(shouldHide ? -110 : 0);
            root.classList.toggle('is-hidden', shouldHide);
          },
          onLeaveBack: () => {
            setY(0);
            root.classList.remove('is-hidden');
          },
        });

        return () => {
          intro.kill();
          hideTrigger.kill();
          setY(0);
          root.classList.remove('is-hidden');
        };
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(bar, { yPercent: 0 });
      });
    },
  });

  if (!record) {
    controller.abort();
    return null;
  }

  const originalDestroy = record.destroy.bind(record);
  record.destroy = () => {
    controller.abort();
    originalDestroy();
  };

  return record;
}
