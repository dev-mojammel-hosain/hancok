export function initCatalog(motion) {
  return motion.registerSection('catalog', {
    root: '[data-section="catalog"]',
    setup({ gsap, root, select }) {
      const copy = root.querySelector('[data-catalog-copy]');
      const eyebrow = root.querySelector('.s-catalog__eyebrow');
      const title = root.querySelector('.s-catalog__title');
      const body = root.querySelector('.s-catalog__body');
      const cta = root.querySelector('.s-catalog__cta');
      const fanImages = select('.s-catalog__fan-img');

      if (!copy || !fanImages.length) {
        return;
      }

      const offsets = [
        { x: -90, rotation: -8 },
        { x: 90, rotation: 8 },
        { x: -45, rotation: -4 },
        { x: 45, rotation: 4 },
        { x: 0, rotation: 0 },
      ];

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const copyTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top 75%',
            once: true,
          },
        });

        copyTimeline
          .from(copy, {
            x: -30,
            autoAlpha: 0,
            duration: 0.9,
            ease: 'power3.out',
          })
          .from(
            eyebrow,
            { y: 14, autoAlpha: 0, duration: 0.5 },
            '-=0.55',
          )
          .from(
            title,
            { y: 24, autoAlpha: 0, duration: 0.8 },
            '-=0.4',
          )
          .from(
            body,
            { y: 18, autoAlpha: 0, duration: 0.7 },
            '-=0.4',
          )
          .from(
            cta,
            { y: 14, autoAlpha: 0, duration: 0.6 },
            '-=0.4',
          )
          .from(
            fanImages,
            {
              x: (index) => offsets[index]?.x ?? 0,
              rotation: (index) => offsets[index]?.rotation ?? 0,
              scale: 0.92,
              autoAlpha: 0,
              duration: 0.9,
              stagger: 0.08,
              ease: 'power3.out',
            },
            '-=0.9',
          );

        return () => copyTimeline.kill();
      });
    },
  });
}
