import { isReducedMotion } from './config.js';

export function initStore(motion) {
  const controller = new AbortController();
  const { signal } = controller;

  const record = motion.registerSection('store', {
    root: '[data-section="store"]',
    setup({ gsap, root, select }) {
      const lines = select('[data-store-line]');
      const rule = root.querySelector('[data-store-rule]');
      const cards = select('[data-store-card]');
      const images = select('.s-store__image');
      const adds = select('[data-store-add]');
      const grid = root.querySelector('[data-store-grid]');
      const prev = root.querySelector('[data-store-prev]');
      const next = root.querySelector('[data-store-next]');

      if (!grid) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top 72%',
            once: true,
          },
        });

        timeline
          .from(lines, {
            yPercent: 110,
            duration: 1,
            stagger: 0.1,
            ease: 'expo.out',
          })
          .from(
            rule,
            { scaleX: 0, duration: 0.6, ease: 'power3.inOut' },
            '-=0.35',
          )
          .from(
            cards,
            {
              y: 60,
              autoAlpha: 0,
              duration: 0.9,
              stagger: 0.1,
              ease: 'power3.out',
            },
            '-=0.4',
          )
          .from(
            images,
            {
              scale: 1.08,
              duration: 1,
              stagger: 0.08,
              ease: 'power2.out',
            },
            '-=0.9',
          );

        return () => timeline.kill();
      });

      const scrollRail = (direction) => {
        grid.scrollBy({
          left: direction * 335,
          behavior: isReducedMotion() ? 'auto' : 'smooth',
        });
      };

      prev?.addEventListener('click', () => scrollRail(-1), { signal });
      next?.addEventListener('click', () => scrollRail(1), { signal });

      adds.forEach((button) => {
        button.addEventListener(
          'click',
          () => {
            const original = button.textContent;
            button.textContent = 'ADDED';
            button.disabled = true;

            if (!isReducedMotion()) {
              gsap.fromTo(
                button,
                { scale: 0.94 },
                { scale: 1, duration: 0.3, ease: 'back.out(2)' },
              );
            }

            window.setTimeout(() => {
              button.textContent = original;
              button.disabled = false;
            }, 1200);
          },
          { signal },
        );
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
