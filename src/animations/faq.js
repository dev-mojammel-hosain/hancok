export function initFaq(motion) {
  const controller = new AbortController();
  const { signal } = controller;

  const record = motion.registerSection('faq', {
    root: '[data-section="faq"]',
    setup({ gsap, root, select }) {
      const lines = select('[data-faq-line]');
      const rule = root.querySelector('[data-faq-rule]');
      const items = select('[data-faq-item]');
      const toggles = select('[data-faq-trigger]');
      const dividers = select('.s-faq__divider');

      if (!items.length) {
        return;
      }

      const setOpen = (item, open) => {
        item.classList.toggle('is-open', open);
        const trigger = item.querySelector('[data-faq-trigger]');
        trigger?.setAttribute('aria-expanded', open ? 'true' : 'false');
      };

      toggles.forEach((trigger) => {
        trigger.addEventListener(
          'click',
          () => {
            const item = trigger.closest('[data-faq-item]');
            if (!item) {
              return;
            }

            const wasOpen = item.classList.contains('is-open');
            items.forEach((entry) => setOpen(entry, false));

            if (!wasOpen) {
              setOpen(item, true);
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
            items,
            {
              y: 30,
              autoAlpha: 0,
              duration: 0.7,
              stagger: 0.08,
              ease: 'power3.out',
            },
            '-=0.4',
          )
          .from(
            dividers,
            {
              scaleX: 0,
              scaleY: 0,
              duration: 0.8,
              ease: 'power3.inOut',
            },
            '-=0.5',
          );

        return () => timeline.kill();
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
