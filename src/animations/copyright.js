export function initCopyright(motion) {
  return motion.registerSection('copyright', {
    root: '[data-section="copyright"]',
    setup({ gsap, root }) {
      const inner = root.querySelector('.s-copyright__inner');

      if (!inner) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tween = gsap.from(inner, {
          autoAlpha: 0,
          y: 10,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            once: true,
          },
        });

        return () => tween.kill();
      });
    },
  });
}
