export function initFooter(motion) {
  return motion.registerSection('footer', {
    root: '[data-section="footer"]',
    setup({ gsap, root, select }) {
      const top = root.querySelector('[data-footer-top]');
      const navLinks = select('[data-footer-nav] a');
      const contactItems = select('.s-footer__contact-item');

      if (!top) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top bottom',
            once: true,
          },
        });

        timeline
          .from(top, {
            y: 20,
            autoAlpha: 0,
            duration: 0.8,
            ease: 'power3.out',
          })
          .from(
            navLinks,
            {
              y: 14,
              autoAlpha: 0,
              duration: 0.5,
              stagger: 0.05,
            },
            '-=0.45',
          )
          .from(
            contactItems,
            {
              y: 18,
              autoAlpha: 0,
              duration: 0.6,
              stagger: 0.08,
            },
            '-=0.35',
          );

        return () => timeline.kill();
      });
    },
  });
}
