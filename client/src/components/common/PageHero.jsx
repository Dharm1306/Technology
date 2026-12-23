import React from 'react';
import { motion } from 'framer-motion';

const PageHero = ({
  eyebrow,
  title,
  description,
  compact = false,
  children,
}) => (
  <section
    className={`relative bg-white text-[#0F172A] border-b border-[#E2E8F0] overflow-hidden ${
      compact ? 'pt-32 pb-12 md:pt-36 md:pb-16' : 'pt-36 pb-16 md:pt-44 md:pb-24'
    }`}
  >
    <div className="absolute inset-0 aww-grid aww-grid-mask opacity-75 pointer-events-none" />
    {/* Soft airy ambient tint on pure white (never dark/heavy) */}
    <div
      className="pointer-events-none absolute -top-24 right-[-80px] w-[380px] h-[380px] rounded-full bg-[#DBEAFE]/45 blur-[110px]"
      aria-hidden="true"
    />
    <div
      className="pointer-events-none absolute bottom-[-120px] left-[-60px] w-[340px] h-[340px] rounded-full bg-[#EDE9FE]/50 blur-[110px]"
      aria-hidden="true"
    />

    <div className="section-container relative z-10 space-y-5">
      {eyebrow ? (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3.5 py-1 font-accent text-[11px] font-medium uppercase tracking-[0.16em] text-[#4338CA]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gradient-brand" />
          {eyebrow}
        </motion.span>
      ) : null}

      {title ? (
        <motion.h1
          initial={{ y: 18 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[66px] leading-[1.02] tracking-[-0.045em] text-[#0F172A] max-w-4xl"
        >
          {title}
        </motion.h1>
      ) : null}

      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[#475569] text-base md:text-lg leading-relaxed max-w-2xl"
        >
          {description}
        </motion.p>
      ) : null}

      {children ? <div className="pt-2">{children}</div> : null}
    </div>
  </section>
);

export default PageHero;
