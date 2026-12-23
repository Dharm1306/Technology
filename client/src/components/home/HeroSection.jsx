import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import Button from '../common/Button';
import MagneticButton from '../animations/MagneticButton';
import { prefersReducedMotion } from '../../animations/gsapConfig';

const renderHeading = (heading = '', highlightedWords = []) => {
  if (!heading) return null;
  const tokens = heading.split(/(\s+)/);
  const highlightSet = new Set(
    (highlightedWords || [])
      .map((w) => String(w).replace(/[^a-zA-Z0-9-]/g, '').toLowerCase())
      .filter(Boolean)
  );

  if (highlightSet.size === 0) return heading;

  return tokens.map((token, idx) => {
    const clean = token.replace(/[^a-zA-Z0-9-]/g, '').toLowerCase();
    if (clean && highlightSet.has(clean)) {
      return (
        <span key={idx} className="text-gradient-brand">
          {token}
        </span>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
};

const HeroSection = ({ hero, company }) => {
  const [wordIdx, setWordIdx] = useState(0);
  const sectionRef = useRef(null);
  const reduced = prefersReducedMotion();
  const animatedTexts = hero?.animatedTexts || [];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 46]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [1, 1.05]);

  useEffect(() => {
    if (animatedTexts.length <= 1) return undefined;
    const id = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % animatedTexts.length);
    }, 2800);
    return () => clearInterval(id);
  }, [animatedTexts.length]);

  if (!hero) return null;

  const bgImage = hero.backgroundImages?.[0]?.url || '';
  const bgVideo = hero.backgroundVideos?.[0]?.url || '';
  const description = hero.description || hero.subHeading || '';
  const dbButtons = hero.ctaButtons || [];

  const primaryBtn = dbButtons[0] || { label: 'Explore Our Work', url: '/projects' };
  const secondaryBtn = dbButtons[1] || { label: 'Start a Project', url: '/contact' };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between bg-white text-[#0F172A] pt-28 md:pt-32 pb-10 overflow-hidden"
    >
      {/* Optional DB hero media in natural full color */}
      {bgVideo ? (
        <video
          src={bgVideo}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-[0.08] pointer-events-none"
        />
      ) : bgImage ? (
        <img
          src={bgImage}
          alt={hero.backgroundImages?.[0]?.altText || ''}
          className="absolute inset-0 w-full h-full object-cover opacity-[0.09] pointer-events-none"
        />
      ) : null}

      {/* Airy white grid + subtle pastel blue/violet glow (never heavy bg!) */}
      <div className="absolute inset-0 aww-grid aww-grid-mask opacity-75 pointer-events-none" />
      <div
        className="pointer-events-none absolute -top-24 right-[-60px] w-[420px] h-[420px] rounded-full bg-[#DBEAFE]/45 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 left-[-80px] w-[360px] h-[360px] rounded-full bg-[#EDE9FE]/45 blur-[120px]"
        aria-hidden="true"
      />

      {/* Main Split Grid */}
      <div className="section-container relative z-10 flex-1 flex items-center py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          <div className="lg:col-span-7 space-y-6 md:space-y-7">
            {hero.availabilityStatus && hero.availabilityText ? (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-4 py-1.5 font-accent text-[11px] uppercase tracking-[0.16em] text-[#4338CA]"
              >
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-dot-pulse" />
                <span>{hero.availabilityText}</span>
              </motion.div>
            ) : company?.tagline ? (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-4 py-1.5 font-accent text-[11px] uppercase tracking-[0.16em] text-[#4338CA]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-brand" />
                <span>{company.tagline}</span>
              </motion.div>
            ) : null}

            <motion.h1
              initial={{ y: 22 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading font-bold leading-[1.02] tracking-[-0.045em] text-[clamp(2.6rem,5.4vw,5rem)] text-[#0F172A]"
            >
              {renderHeading(hero.mainHeading || company?.companyName, hero.highlightedWords)}
            </motion.h1>

            {animatedTexts.length > 0 ? (
              <div className="h-7 overflow-hidden flex items-center gap-3">
                <span className="w-7 h-[2px] rounded-full bg-gradient-brand shrink-0" />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={animatedTexts[wordIdx]}
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -16, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="font-accent text-xs sm:text-[13px] font-medium uppercase tracking-[0.18em] text-[#4F46E5]"
                  >
                    {animatedTexts[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            ) : null}

            {description ? (
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12 }}
                className="text-[#475569] text-base md:text-lg leading-relaxed max-w-xl"
              >
                {description}
              </motion.p>
            ) : null}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticButton>
                <Button
                  to={primaryBtn.url}
                  variant="primary"
                  size="lg"
                  openInNewTab={primaryBtn.openInNewTab}
                >
                  {primaryBtn.label}
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button
                  to={secondaryBtn.url}
                  variant="outline"
                  size="lg"
                  openInNewTab={secondaryBtn.openInNewTab}
                >
                  {secondaryBtn.label}
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            style={{ y: mediaY, scale: mediaScale }}
            className="lg:col-span-5 flex items-center justify-center will-change-transform"
          >
            <motion.div
              initial={reduced ? false : { opacity: 0.4, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[560px]"
            >
              <img
                src="/images/hero-tech.jpg"
                alt="Colorful minimalist microprocessor and glass UI engineering ecosystem"
                loading="eager"
                className="w-full h-auto object-contain rounded-3xl drop-shadow-[0_24px_48px_rgba(79,70,229,0.12)]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="section-container relative z-10 flex items-center justify-between gap-6 pt-6 border-t border-[#E2E8F0]">
        <a
          href="#visual-showcase"
          className="group inline-flex items-center gap-3 text-xs font-accent uppercase tracking-[0.18em] text-[#475569] hover:text-[#4F46E5] transition-colors"
        >
          <span className="relative w-[2px] h-10 bg-[#E2E8F0] overflow-hidden rounded-full">
            <span className="absolute inset-x-0 top-0 h-5 bg-gradient-brand animate-scroll-cue" />
          </span>
          <span>Scroll to explore</span>
        </a>

        {company?.companyName ? (
          <span className="hidden sm:inline font-accent text-[10px] uppercase tracking-[0.22em] text-[#64748B]">
            {company.companyName}
          </span>
        ) : null}
      </div>
    </section>
  );
};

export default HeroSection;
