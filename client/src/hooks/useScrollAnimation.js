import { useEffect, useRef } from 'react';
import { animateSectionEntrance } from '../animations/scrollAnimations';

export const useScrollAnimation = (preset = 'fade-up') => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const tween = animateSectionEntrance(el, preset);
    return () => {
      if (tween) {
        tween.scrollTrigger?.kill();
        tween.kill();
      }
    };
  }, [preset]);

  return ref;
};
