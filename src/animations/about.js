export function initAbout(motion) {
  return motion.registerSection('about', {
    root: '[data-section="about"]',
    setup({ gsap, ScrollTrigger, root, select }) {
      const lines = select('[data-about-line]');
      const rule = root.querySelector('[data-about-rule]');
      const image = root.querySelector('.s-about__image');
      const frameH = root.querySelector('[data-about-frame-h]');
      const frameV = root.querySelector('[data-about-frame-v]');
      const subhead = root.querySelector('[data-about-subhead]');
      const listItems = select('[data-about-list]');
      const body = root.querySelector('[data-about-body]');
      const cta = root.querySelector('.s-about__cta');
      const counterCards = select('[data-about-counter]');
      const counterValues = select('[data-counter]');
      const counters = root.querySelector('[data-about-counters]');

      if (!image || !counters) {
        return;
      }

      const targets = counterValues.map((element) => ({
        element,
        target: Number(element.dataset.target ?? 0),
        suffix: element.dataset.suffix ?? '',
      }));

      const setTargets = () => {
        targets.forEach(({ element, target, suffix }) => {
          element.textContent = `${target}${suffix}`;
        });
      };

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        targets.forEach(({ element, suffix }) => {
          element.textContent = `0${suffix}`;
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top 75%',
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
            image,
            {
              clipPath: 'inset(0 100% 0 0)',
              duration: 1.1,
              ease: 'expo.out',
            },
            '-=0.45',
          )
          .from(
            frameH,
            { scaleX: 0, duration: 0.5, ease: 'power3.inOut' },
            '-=0.9',
          )
          .from(
            frameV,
            { scaleY: 0, duration: 0.5, ease: 'power3.inOut' },
            '-=0.75',
          )
          .from(
            subhead,
            { y: 20, autoAlpha: 0, duration: 0.8 },
            '-=0.8',
          )
          .from(
            listItems,
            {
              x: -20,
              autoAlpha: 0,
              duration: 0.6,
              stagger: 0.06,
            },
            '-=0.55',
          )
          .from(
            body,
            { y: 20, autoAlpha: 0, duration: 0.8 },
            '-=0.35',
          )
          .from(
            cta,
            { y: 16, autoAlpha: 0, duration: 0.7 },
            '-=0.45',
          )
          .from(
            counterCards,
            {
              y: 60,
              autoAlpha: 0,
              rotateX: 8,
              duration: 0.9,
              stagger: 0.1,
              ease: 'power3.out',
            },
            '-=0.3',
          );

        const countTweens = [];
        const counterTrigger = ScrollTrigger.create({
          trigger: counters,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            targets.forEach(({ element, target, suffix }) => {
              const proxy = { value: 0 };
              countTweens.push(
                gsap.to(proxy, {
                  value: target,
                  duration: 1.5,
                  ease: 'power2.out',
                  onUpdate: () => {
                    element.textContent = `${Math.round(proxy.value)}${suffix}`;
                  },
                }),
              );
            });
          },
        });

        return () => {
          timeline.kill();
          counterTrigger.kill();
          countTweens.forEach((tween) => tween.kill());
          setTargets();
        };
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        setTargets();
      });
    },
  });
}
