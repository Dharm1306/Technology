import React from 'react';
import { motion } from 'framer-motion';
import { prefersReducedMotion } from '../../animations/gsapConfig';

const ImageReveal = ({ src, alt = '', className = '', imgClassName = '' }) => {
  if (!src) return null;

  return (
    <div className={`relative overflow-hidden bg-bg-secondary ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={prefersReducedMotion() ? false : { scale: 1.08, opacity: 0.2 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full h-full object-cover transition-transform duration-700 ${imgClassName}`}
      />
    </div>
  );
};

export default ImageReveal;
