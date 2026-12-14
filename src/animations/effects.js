import gsap from 'gsap';
import { DISTANCE, DURATION, EASE, STAGGER } from './config.js';

/*
 * Shared GSAP effects. Each effect uses `from()` so content stays visible
 * when JavaScript is unavailable or an animation is never called.
 */

function registerOnce(effectConfig) {
  if (!gsap.effects?.[effectConfig.name]) {
    gsap.registerEffect(effectConfig);
  }
}

registerOnce({
  name: 'fadeUp',
  defaults: {
    y: DISTANCE.md,
    autoAlpha: 0,
    duration: DURATION.reveal,
    ease: EASE.out,
    stagger: STAGGER.base,
  },
  effect(targets, config) {
    return gsap.from(targets, { ...config });
  },
});

registerOnce({
  name: 'clipReveal',
  defaults: {
    clipPath: 'inset(100% 0% 0% 0%)',
    duration: DURATION.reveal,
    ease: EASE.outStrong,
  },
  effect(targets, config) {
    return gsap.from(targets, { ...config });
  },
});

registerOnce({
  name: 'drawRule',
  defaults: {
    scaleX: 0,
    transformOrigin: 'left center',
    duration: DURATION.base,
    ease: EASE.inOut,
    stagger: STAGGER.tight,
  },
  effect(targets, config) {
    return gsap.from(targets, { ...config });
  },
});
