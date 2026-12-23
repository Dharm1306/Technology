import React from 'react';
import { motion } from 'framer-motion';
import { pageTransitionVariants } from '../../animations/motionVariants';
import { prefersReducedMotion } from '../../animations/gsapConfig';

const PageTransition = ({ children }) => {
  if (prefersReducedMotion()) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
