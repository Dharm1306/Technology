import React from 'react';
import SectionHeading from '../common/SectionHeading';
import DynamicIcon from '../common/DynamicIcon';
import SpotlightTiltCard from '../animations/SpotlightTiltCard';

const ICON_PALETTES = [
  'bg-[#EFF6FF] border-[#BFDBFE] text-[#2563EB]',
  'bg-[#F5F3FF] border-[#DDD6FE] text-[#7C3AED]',
  'bg-[#ECFEFF] border-[#A5F3FC] text-[#0891B2]',
  'bg-[#ECFDF5] border-[#A7F3D0] text-[#059669]',
  'bg-[#FDF2F8] border-[#FBCFE8] text-[#DB2777]',
  'bg-[#FFF7ED] border-[#FED7AA] text-[#EA580C]',
];

const BenefitsSection = ({ benefits = [], sectionConfig }) => {
  if (!benefits || benefits.length === 0) return null;

  return (
    <section id="why-choose-us" className="relative py-24 md:py-32 bg-white text-[#0F172A]">
      <div className="section-container">
        <SectionHeading
          subtitle={sectionConfig?.subtitle || 'Why Choose Us'}
          heading={sectionConfig?.heading || 'Built for Speed, Scale & Longevity'}
          description={sectionConfig?.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((item, idx) => (
            <SpotlightTiltCard key={item._id || item.title} className="p-7 space-y-5 h-full">
              <div className="flex items-center justify-between">
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center ${
                    ICON_PALETTES[idx % ICON_PALETTES.length]
                  }`}
                >
                  <DynamicIcon name={item.icon} className="w-5 h-5" fallback="CheckCircle2" />
                </div>
                <span className="font-accent text-[11px] font-semibold text-[#64748B] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="font-heading text-xl font-bold text-[#0F172A]">{item.title}</h3>
              {item.description ? (
                <p className="text-sm text-[#475569] leading-relaxed">{item.description}</p>
              ) : null}
            </SpotlightTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
