import { isReducedMotion } from './config.js';

export function initHero(motion) {
  const controller = new AbortController();
  const { signal } = controller;

  const record = motion.registerSection('hero', {
    root: '[data-section="hero"]',
    setup({ gsap, ScrollTrigger, root, select }) {
      const media = root.querySelector('[data-hero-media]');
      const image = root.querySelector('.s-hero__image');
      const content = root.querySelector('[data-hero-content]');
      const socials = select('[data-hero-socials] li');
      const eyebrow = root.querySelector('[data-hero-eyebrow]');
      const title = root.querySelector('[data-hero-title]');
      const rule = root.querySelector('[data-hero-rule]');
      const body = root.querySelector('[data-hero-body]');
      const cta = root.querySelector('[data-hero-cta]');

      if (!media || !image || !content || !cta) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const timeline = gsap.timeline({
          defaults: { ease: 'expo.out' },
        });

        timeline
          .from(media, { autoAlpha: 0, duration: 1.6 }, 0)
          .from(image, { scale: 1.12, duration: 1.6, ease: 'power2.out' }, 0)
          .from(eyebrow, { y: 20, autoAlpha: 0, duration: 0.8 }, 0.2)
          .from(title, { yPercent: 110, duration: 1.2 }, 0.3)
          .from(rule, { scaleX: 0, duration: 0.7, ease: 'power3.inOut' }, 0.8)
          .from(body, { y: 24, autoAlpha: 0, duration: 0.9 }, 0.9)
          .from(cta, { y: 20, autoAlpha: 0, duration: 0.8 }, 1.05)
          .from(
            socials,
            {
              y: 18,
              autoAlpha: 0,
              duration: 0.6,
              stagger: 0.07,
            },
            1.2,
          );

        return () => timeline.kill();
      });

      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const imageParallax = gsap.to(image, {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });

          const contentParallax = gsap.to(content, {
            y: -80,
            opacity: 0.35,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });

          return () => {
            imageParallax.kill();
            contentParallax.kill();
          };
        },
      );

      const xTo = gsap.quickTo(cta, 'x', {
        duration: 0.35,
        ease: 'power3.out',
      });
      const yTo = gsap.quickTo(cta, 'y', {
        duration: 0.35,
        ease: 'power3.out',
      });

      const onMove = (event) => {
        if (
          isReducedMotion() ||
          !window.matchMedia('(pointer: fine)').matches
        ) {
          return;
        }

        const rect = cta.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        xTo(x * 0.18);
        yTo(y * 0.18);
      };

      const reset = () => {
        xTo(0);
        yTo(0);
      };

      cta.addEventListener('pointermove', onMove, { signal });
      cta.addEventListener('pointerleave', reset, { signal });
      cta.addEventListener('blur', reset, { signal });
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
