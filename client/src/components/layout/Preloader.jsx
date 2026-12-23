import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandMark from '../common/BrandMark';

const Preloader = ({ ready = false, company = null, enabled = true }) => {
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setDismissed(true);
      return undefined;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (ready) return 100;
        const step = Math.max(4, Math.floor((94 - prev) * 0.2));
        return Math.min(94, prev + step);
      });
    }, 38);

    return () => clearInterval(interval);
  }, [ready, enabled]);

  useEffect(() => {
    if (!enabled || !ready) return undefined;
    setProgress(100);
    const timer = setTimeout(() => setDismissed(true), 380);
    return () => clearTimeout(timer);
  }, [ready, enabled]);

  if (!enabled) return null;

  return (
    <AnimatePresence>
      {!dismissed ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 bg-white text-[#09090B] select-none overflow-hidden"
        >
          <div className="relative z-10 flex flex-col items-center gap-7 w-full max-w-sm">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3"
            >
              {company?.logo?.url ? (
                <img
                  src={company.logo.url}
                  alt={company.logo.altText || company.companyName || 'Logo'}
                  className="h-10 w-auto object-contain"
                />
              ) : (
                <BrandMark className="w-10 h-10" />
              )}
              <span className="font-heading text-lg font-bold tracking-tight uppercase text-[#09090B]">
                {company?.companyName || 'ANJORA TECHNOLOGIES'}
              </span>
            </motion.div>

            <div className="font-heading text-6xl md:text-7xl font-bold tabular-nums tracking-[-0.05em] text-gradient-brand">
              {String(progress).padStart(3, '0')}%
            </div>

            <div className="w-full h-[3px] bg-[#E2E8F0] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-brand transition-all duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default Preloader;
