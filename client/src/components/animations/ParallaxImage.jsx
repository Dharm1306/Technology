import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';

const ParallaxImage = ({ src, alt = '', className = '', speed = 28 }) => {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    if (!wrapRef.current || !imgRef.current || prefersReducedMotion()) return undefined;
    const tween = gsap.fromTo(
      imgRef.current,
      { y: -speed },
      {
        y: speed,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [speed]);

  if (!src) return null;

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-[116%] -mt-[8%] object-cover will-change-transform"
      />
    </div>
  );
};

export default ParallaxImage;
