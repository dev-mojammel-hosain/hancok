export function initSale(motion) {
  return motion.registerSection('sale', {
    root: '[data-section="sale"]',
    setup({ gsap, root, select }) {
      const lines = select('[data-sale-line]');
      const rule = root.querySelector('[data-sale-rule]');
      const grid = root.querySelector('[data-sale-grid]');
      const cards = select('[data-sale-card]');
      const covers = select('.s-sale__cover img:first-child');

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
            covers,
            {
              scale: 1.12,
              duration: 1.1,
              stagger: 0.08,
              ease: 'power2.out',
            },
            '-=0.9',
          );

        return () => timeline.kill();
      });
    },
  });
}
