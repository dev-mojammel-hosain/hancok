export function initNewsletter(motion) {
  const controller = new AbortController();
  const { signal } = controller;

  const record = motion.registerSection('newsletter', {
    root: '[data-section="newsletter"]',
    setup({ gsap, root }) {
      const bar = root.querySelector('[data-newsletter-bar]');
      const copy = root.querySelector('.s-newsletter__copy');
      const form = root.querySelector('[data-newsletter-form]');
      const input = root.querySelector('.s-newsletter__input');
      const submit = root.querySelector('[data-newsletter-submit]');
      const status = root.querySelector('[data-newsletter-status]');

      if (!bar || !form || !input || !submit) {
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
          .from(bar, {
            clipPath: 'inset(0 0 100% 0)',
            duration: 0.9,
            ease: 'expo.out',
          })
          .from(copy, { y: 18, autoAlpha: 0, duration: 0.7 }, '-=0.45')
          .from(form, { y: 18, autoAlpha: 0, duration: 0.7 }, '-=0.55');

        return () => timeline.kill();
      });

      const setStatus = (message) => {
        if (status) {
          status.textContent = message;
        }
      };

      form.addEventListener(
        'submit',
        async (event) => {
          event.preventDefault();

          if (!input.checkValidity()) {
            input.setAttribute('aria-invalid', 'true');
            setStatus('Enter a valid email address.');
            input.focus();
            return;
          }

          input.removeAttribute('aria-invalid');
          submit.disabled = true;
          submit.textContent = 'SUBSCRIBING…';
          setStatus('Subscribing…');

          try {
            const response = await fetch('/api/subscribe', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email: input.value.trim() }),
            });

            if (!response.ok) {
              throw new Error(`Subscribe failed: ${response.status}`);
            }

            root.classList.add('is-success');
            submit.textContent = 'SUBSCRIBED';
            setStatus('Subscribed. Thank you.');

            window.setTimeout(() => {
              form.reset();
              root.classList.remove('is-success');
              submit.disabled = false;
              submit.textContent = 'SUBSCRIBE';
              setStatus('');
            }, 2500);
          } catch (error) {
            root.classList.remove('is-success');
            submit.disabled = false;

            if (error.name === 'AbortError') {
              submit.textContent = 'SUBSCRIBE';
              setStatus('');
            } else {
              submit.textContent = 'TRY AGAIN';
              setStatus('Something went wrong. Try again.');
            }
          }
        },
        { signal },
      );

      input.addEventListener(
        'input',
        () => {
          if (input.getAttribute('aria-invalid') === 'true') {
            input.removeAttribute('aria-invalid');
            setStatus('');
          }
        },
        { signal },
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
