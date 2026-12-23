import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import SpotlightTiltCard from '../animations/SpotlightTiltCard';

const TechnologiesSection = ({ technologies = [], sectionConfig }) => {
  const [selectedCat, setSelectedCat] = useState('');
  const categories = useMemo(
    () => Array.from(new Set(technologies.map((t) => t.category).filter(Boolean))),
    [technologies]
  );

  if (!technologies || technologies.length === 0) return null;

  const filtered = selectedCat
    ? technologies.filter((t) => t.category === selectedCat)
    : technologies;

  const rowA = [...technologies, ...technologies, ...technologies];
  const rowB = [
    ...[...technologies].reverse(),
    ...[...technologies].reverse(),
    ...[...technologies].reverse(),
  ];

  return (
    <section
      id="technologies"
      className="relative py-24 md:py-32 bg-white text-[#09090B] border-y border-[#E4E4E7] overflow-hidden"
    >
      <div className="section-container relative z-10">
        <SectionHeading
          subtitle={sectionConfig?.subtitle || 'Tech Stack'}
          heading={sectionConfig?.heading || 'Technologies We Engineer With'}
          description={sectionConfig?.description}
        />

        {categories.length > 0 ? (
          <div className="flex flex-wrap gap-2.5 mb-10">
            {[
              { key: '', label: `All (${technologies.length})` },
              ...categories.map((c) => ({ key: c, label: c })),
            ].map((tab) => {
              const active = selectedCat === tab.key;
              return (
                <button
                  key={tab.key || 'all'}
                  type="button"
                  onClick={() => setSelectedCat(tab.key)}
                  className={`relative px-4 py-2 rounded-full font-accent text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    active ? 'text-white' : 'text-[#52525B] hover:text-[#09090B]'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="whiteTechTab"
                      className="absolute inset-0 rounded-full bg-[#09090B]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  ) : (
                    <span className="absolute inset-0 rounded-full border border-[#D4D4D8] bg-white" />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filtered.map((tech) => (
            <SpotlightTiltCard
              key={tech._id || tech.name}
              className="p-5 flex flex-col items-start gap-4 h-full group"
              tilt={false}
            >
              {tech.logo?.url ? (
                <div className="w-11 h-11 rounded-xl bg-[#FAFAFA] border border-[#E4E4E7] flex items-center justify-center p-2">
                  <img
                    src={tech.logo.url}
                    alt={tech.name}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="w-11 h-11 rounded-xl bg-[#FAFAFA] border border-[#E4E4E7] flex items-center justify-center font-accent text-xs font-semibold text-[#09090B] group-hover:bg-[#09090B] group-hover:text-white group-hover:border-[#09090B] transition-colors">
                  {tech.name.slice(0, 2).toUpperCase()}
                </div>
              )}
              <div className="min-w-0 w-full">
                <p className="font-heading text-sm font-bold text-[#09090B] truncate">{tech.name}</p>
                {tech.category ? (
                  <p className="font-accent text-[10px] uppercase tracking-[0.12em] text-[#71717A] truncate mt-0.5">
                    {tech.category}
                  </p>
                ) : null}
              </div>
            </SpotlightTiltCard>
          ))}
        </div>
      </div>

      {/* Dual Opposing Infinite Marquee Ribbons */}
      <div className="mt-16 space-y-4 marquee-mask marquee-wrapper">
        <div className="marquee-track flex items-center gap-4">
          {rowA.map((tech, idx) => (
            <span
              key={`a-${tech.name}-${idx}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E4E4E7] bg-white px-5 py-2.5 font-accent text-xs uppercase tracking-[0.14em] text-[#09090B] whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#09090B]" />
              {tech.name}
            </span>
          ))}
        </div>
        <div className="marquee-track-reverse flex items-center gap-4">
          {rowB.map((tech, idx) => (
            <span
              key={`b-${tech.name}-${idx}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E4E4E7] bg-white px-5 py-2.5 font-accent text-xs uppercase tracking-[0.14em] text-[#52525B] whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#71717A]" />
              {tech.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologiesSection;
