import { gsap, prefersReducedMotion } from './gsapConfig';

export const animateSectionEntrance = (target, preset = 'fade-up') => {
  if (!target || prefersReducedMotion() || preset === 'none') return null;

  const fromVars =
    preset === 'slide'
      ? { opacity: 0.01, x: -24 }
      : preset === 'reveal'
        ? { opacity: 0.01, y: 28, scale: 0.99 }
        : { opacity: 0.01, y: 22 };

  return gsap.fromTo(
    target,
    fromVars,
    {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.65,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: target,
        start: 'top 94%',
        once: true,
        invalidateOnRefresh: true,
      },
    }
  );
};
