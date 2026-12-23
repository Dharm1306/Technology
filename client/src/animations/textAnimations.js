import { gsap, prefersReducedMotion } from './gsapConfig';

export const animateTextReveal = (elements, stagger = 0.06) => {
  if (!elements || prefersReducedMotion()) return null;
  return gsap.fromTo(
    elements,
    { yPercent: 105, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration: 0.9,
      stagger,
      ease: 'power4.out',
    }
  );
};
