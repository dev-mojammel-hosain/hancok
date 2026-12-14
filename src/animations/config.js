/**
 * Motion tokens.
 * Keep these in sync with the CSS custom properties in styles/variables.css.
 * GSAP durations are in seconds.
 */

export const EASE = Object.freeze({
  out: 'power3.out',
  outStrong: 'expo.out',
  inOut: 'power4.inOut',
  soft: 'power2.out',
  linear: 'none',
});

export const DURATION = Object.freeze({
  micro: 0.2,
  fast: 0.35,
  base: 0.7,
  reveal: 1,
  cinematic: 1.6,
});

export const STAGGER = Object.freeze({
  tight: 0.06,
  base: 0.08,
  loose: 0.12,
});

export const DISTANCE = Object.freeze({
  sm: 16,
  md: 32,
  lg: 64,
  xl: 96,
});

export const MOTION_QUERY = Object.freeze({
  desktop: '(min-width: 1024px)',
  tablet: '(min-width: 768px) and (max-width: 1023px)',
  mobile: '(max-width: 767px)',
  reduced: '(prefers-reduced-motion: reduce)',
});

export function isReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia(MOTION_QUERY.reduced).matches
  );
}
