export function initTournament(motion) {
  return motion.registerSection('tournament', {
    root: '[data-section="tournament"]',
    setup({ gsap, ScrollTrigger, root, select }) {
      const lines = select('[data-tournament-line]');
      const rule = root.querySelector('[data-tournament-rule]');
      const cards = select('[data-tournament-card]');
      const rows = select('[data-tournament-row]');
      const matches = root.querySelector('[data-tournament-matches]');
      const scores = select('[data-score]');

      if (!matches) {
        return;
      }

      const scoreTargets = scores.map((element) => {
        const [left, right] = (element.dataset.score ?? '0:0')
          .split(':')
          .map(Number);
        return { element, left, right };
      });

      const setScores = () => {
        scoreTargets.forEach(({ element, left, right }) => {
          element.textContent = `${left}:${right}`;
        });
      };

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        scoreTargets.forEach(({ element }) => {
          element.textContent = '0:0';
        });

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
              scale: 0.96,
              rotationY: 8,
              duration: 0.9,
              stagger: 0.12,
              ease: 'power3.out',
            },
            '-=0.4',
          )
          .from(
            rows,
            {
              x: (index) => (index % 2 === 0 ? -36 : 36),
              autoAlpha: 0,
              duration: 0.8,
              stagger: 0.12,
            },
            '-=0.3',
          );

        const scoreTweens = [];
        const scoreTrigger = ScrollTrigger.create({
          trigger: matches,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            scoreTargets.forEach(({ element, left, right }) => {
              const proxy = { left: 0, right: 0 };
              scoreTweens.push(
                gsap.to(proxy, {
                  left,
                  right,
                  duration: 1.2,
                  ease: 'power2.out',
                  onUpdate: () => {
                    element.textContent = `${Math.round(proxy.left)}:${Math.round(proxy.right)}`;
                  },
                }),
              );
            });
          },
        });

        return () => {
          timeline.kill();
          scoreTrigger.kill();
          scoreTweens.forEach((tween) => tween.kill());
          setScores();
        };
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        setScores();
      });
    },
  });
}
