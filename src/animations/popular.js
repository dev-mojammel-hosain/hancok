export function initPopular(motion) {
  return motion.registerSection('popular', {
    root: '[data-section="popular"]',
    setup({ gsap, ScrollTrigger, root, select }) {
      const left = root.querySelector('[data-popular-left]');
      const blob = root.querySelector('.s-popular__blob');
      const cutout = root.querySelector('.s-popular__cutout');
      const trend = root.querySelector('[data-popular-trend]');
      const heading = root.querySelector('[data-popular-heading]');
      const lines = select('[data-popular-line]');
      const rule = root.querySelector('[data-popular-rule]');
      const controls = root.querySelectorAll('.s-popular__control');

      if (!left || !trend || !heading) {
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
            left,
            {
              clipPath: 'inset(100% 0 0 0)',
              duration: 1.1,
              ease: 'expo.out',
            },
            '-=0.5',
          )
          .from(
            trend,
            {
              clipPath: 'inset(100% 0 0 0)',
              duration: 1,
              ease: 'expo.out',
            },
            '-=0.9',
          )
          .from(
            controls,
            {
              autoAlpha: 0,
              x: 12,
              duration: 0.5,
              stagger: 0.08,
            },
            '-=0.5',
          );

        return () => timeline.kill();
      });

      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const parallax = [
            gsap.to(cutout, {
              y: -34,
              ease: 'none',
              scrollTrigger: {
                trigger: root,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }),
            gsap.to(blob, {
              y: 22,
              ease: 'none',
              scrollTrigger: {
                trigger: root,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }),
            gsap.to(trend, {
              y: 26,
              ease: 'none',
              scrollTrigger: {
                trigger: root,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }),
          ];

          return () => parallax.forEach((tween) => tween.kill());
        },
      );
    },
  });
}
