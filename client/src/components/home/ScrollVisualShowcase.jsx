import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { prefersReducedMotion } from '../../animations/gsapConfig';

const GALLERY_ITEMS = [
  {
    index: '01',
    label: 'Software Engineering',
    badgeClass: 'text-[#2563EB]',
    borderHover: 'hover:border-[#60A5FA]',
    tint: 'linear-gradient(135deg, #2563EB 0%, #6366F1 52%, #06B6D4 100%)',
    to: '/about',
    src: '/images/code-engineering.jpg',
    alt: 'Modular software engineering blocks and optical glass architecture',
  },
  {
    index: '02',
    label: 'Web & Mobile Apps',
    badgeClass: 'text-[#7C3AED]',
    borderHover: 'hover:border-[#A78BFA]',
    tint: 'linear-gradient(135deg, #7C3AED 0%, #EC4899 55%, #3B82F6 100%)',
    to: '/services',
    src: '/images/devices-showcase.jpg',
    alt: 'Minimal silver laptop and smartphone displaying clean UI wireframes',
  },
  {
    index: '03',
    label: 'Platforms & UI',
    badgeClass: 'text-[#0891B2]',
    borderHover: 'hover:border-[#22D3EE]',
    tint: 'linear-gradient(135deg, #06B6D4 0%, #2563EB 52%, #10B981 100%)',
    to: '/projects',
    src: '/images/projects-ui.jpg',
    alt: 'Layered frosted glass web dashboard interfaces and UI modules',
  },
  {
    index: '04',
    label: 'Cloud & APIs',
    badgeClass: 'text-[#DB2777]',
    borderHover: 'hover:border-[#F472B6]',
    tint: 'linear-gradient(135deg, #4F46E5 0%, #DB2777 52%, #F59E0B 100%)',
    to: '/technologies',
    src: '/images/cloud-systems.jpg',
    alt: 'Abstract frosted glass cubes and porcelain spheres representing cloud APIs',
  },
];

const ScrollVisualShowcase = () => {
  const sectionRef = useRef(null);
  const reduced = prefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const rowX = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [26, -26]);
  const colEvenY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [28, -28]);
  const colOddY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-18, 24]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], reduced ? [1, 1, 1] : [1.14, 1.02, 1.1]);
  const imgY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-6%', '6%']);

  return (
    <section
      id="visual-showcase"
      ref={sectionRef}
      className="relative bg-white text-[#0F172A] py-20 md:py-28 border-b border-[#E2E8F0] overflow-hidden"
    >
      <div className="section-container space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3.5 py-1 font-accent text-[11px] font-medium uppercase tracking-[0.16em] text-[#4338CA]">
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-brand" />
              Visual Index
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.04em] text-[#0F172A]">
              Crafted for Modern <span className="text-gradient-brand">Technology</span>
            </h2>
          </div>
          <p className="text-sm text-[#475569] max-w-sm leading-relaxed">
            Explore our core engineering disciplines below or click any visual card to dive in.
          </p>
        </div>

        <motion.div
          style={{ x: rowX }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7 will-change-transform"
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.div
              key={item.src}
              initial={reduced ? false : { y: 24 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="will-change-transform"
            >
              <motion.div
                style={{ y: idx % 2 === 0 ? colEvenY : colOddY }}
                className="will-change-transform"
              >
                <Link
                  to={item.to}
                  className={`group block rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden transition-all shadow-[0_8px_28px_rgba(79,70,229,0.06)] hover:shadow-[0_18px_40px_rgba(79,70,229,0.14)] ${item.borderHover}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#FFFFFF] isolate">
                    <motion.img
                      src={item.src}
                      alt={item.alt}
                      loading="eager"
                      style={{ scale: imgScale, y: imgY, filter: 'contrast(1.12) saturate(1.1)' }}
                      className="w-full h-full object-cover will-change-transform transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {/* Luminous prism colorization overlay keeping pure white bright */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: item.tint,
                        mixBlendMode: 'color',
                        opacity: 0.92,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: item.tint,
                        mixBlendMode: 'soft-light',
                        opacity: 0.42,
                      }}
                    />
                  </div>

                  <div className="px-5 py-4 flex items-center justify-between gap-3 border-t border-[#E2E8F0] bg-white">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`font-accent text-[11px] font-semibold tabular-nums ${item.badgeClass}`}>
                        {item.index}
                      </span>
                      <span className="font-heading text-sm font-bold text-[#0F172A] truncate">
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight className={`w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ${item.badgeClass}`} />
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ScrollVisualShowcase;
