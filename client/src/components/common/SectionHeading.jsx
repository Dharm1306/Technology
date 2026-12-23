import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({
  subtitle,
  heading,
  description,
  align = 'left',
  className = '',
}) => {
  if (!heading && !subtitle && !description) return null;

  const alignClass =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-4 max-w-3xl mb-12 md:mb-16 ${alignClass} ${className}`}>
      {subtitle ? (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3.5 py-1 font-accent text-[11px] font-medium uppercase tracking-[0.16em] text-[#4338CA]">
          <span className="w-1.5 h-1.5 rounded-full bg-gradient-brand" />
          {subtitle}
        </span>
      ) : null}
      {heading ? (
        <motion.h2
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold leading-[1.03] tracking-[-0.04em] text-[#0F172A]"
        >
          {heading}
        </motion.h2>
      ) : null}
      {description ? (
        <p className="text-[#475569] text-base md:text-[17px] leading-relaxed max-w-2xl">
          {description}
        </p>
      ) : null}
    </div>
  );
};

export default SectionHeading;
