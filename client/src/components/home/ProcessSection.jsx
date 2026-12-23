import React, { useState } from 'react';
import SectionHeading from '../common/SectionHeading';
import DynamicIcon from '../common/DynamicIcon';

const ProcessSection = ({ processSteps = [], sectionConfig }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  if (!processSteps || processSteps.length === 0) return null;

  return (
    <section className="py-24 md:py-32 bg-white text-[#09090B] border-y border-[#E4E4E7]">
      <div className="section-container">
        <SectionHeading
          subtitle={sectionConfig?.subtitle || 'How We Work'}
          heading={sectionConfig?.heading || 'Engineering Process'}
          description={sectionConfig?.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {processSteps.map((step, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={step._id || step.stepNumber}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`text-left rounded-2xl p-7 flex flex-col gap-5 border transition-all duration-300 ${
                  isActive
                    ? 'bg-white border-[#09090B] shadow-[0_18px_46px_rgba(9,9,11,0.08)]'
                    : 'bg-white border-[#E4E4E7] hover:border-[#A1A1AA]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`font-accent text-xs font-semibold tabular-nums px-3 py-1 rounded-full ${
                      isActive
                        ? 'bg-[#09090B] text-white'
                        : 'border border-[#D4D4D8] text-[#52525B]'
                    }`}
                  >
                    {step.stepNumber || String(idx + 1).padStart(2, '0')}
                  </span>
                  <DynamicIcon
                    name={step.icon}
                    className={`w-5 h-5 ${isActive ? 'text-[#09090B]' : 'text-[#71717A]'}`}
                    fallback="Compass"
                  />
                </div>

                <div className="space-y-2">
                  <h3 className="font-heading text-xl font-bold text-[#09090B]">{step.title}</h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">{step.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
