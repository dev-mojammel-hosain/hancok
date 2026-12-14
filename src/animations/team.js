export function initTeam(motion) {
  const controller = new AbortController();
  const { signal } = controller;

  const record = motion.registerSection('team', {
    root: '[data-section="team"]',
    setup({ gsap, root, select }) {
      const lines = select('[data-team-line]');
      const rule = root.querySelector('[data-team-rule]');
      const cards = select('[data-team-card]');
      const toggles = select('[data-team-toggle]');
      const images = select('.s-team__image');

      if (!cards.length) {
        return;
      }

      const setOpen = (card, open) => {
        card.classList.toggle('is-open', open);
        const toggle = card.querySelector('[data-team-toggle]');
        toggle?.setAttribute('aria-expanded', open ? 'true' : 'false');
      };

      toggles.forEach((toggle) => {
        toggle.addEventListener(
          'click',
          () => {
            const card = toggle.closest('[data-team-card]');
            if (!card) {
              return;
            }

            const wasOpen = card.classList.contains('is-open');
            cards.forEach((item) => setOpen(item, false));

            if (!wasOpen) {
              setOpen(card, true);
            }
          },
          { signal },
        );
      });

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
              stagger: 0.12,
              ease: 'power3.out',
            },
            '-=0.4',
          );

        return () => timeline.kill();
      });

      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const parallax = images.map((image) =>
            gsap.fromTo(
              image,
              { yPercent: -4, scale: 1.06 },
              {
                yPercent: 4,
                scale: 1.06,
                ease: 'none',
                scrollTrigger: {
                  trigger: image.closest('[data-team-card]'),
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              },
            ),
          );

          return () => parallax.forEach((tween) => tween.kill());
        },
      );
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
