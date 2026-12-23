import React from 'react';
import AnimatedCounter from '../common/AnimatedCounter';
import DynamicIcon from '../common/DynamicIcon';

const StatisticsSection = ({ statistics = [] }) => {
  if (!statistics || statistics.length === 0) return null;

  return (
    <section className="relative bg-white border-y border-[#E4E4E7] py-12 md:py-16">
      <div className="section-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {statistics.map((stat) => (
            <div
              key={stat._id || stat.label}
              className="aww-card rounded-2xl p-6 md:p-7 space-y-2.5"
            >
              <div className="flex items-center gap-2 text-[#52525B]">
                {stat.icon ? (
                  <DynamicIcon name={stat.icon} className="w-4 h-4 text-[#09090B]" />
                ) : null}
                <span className="font-accent text-[10px] uppercase tracking-[0.16em]">
                  {stat.label}
                </span>
              </div>
              <div className="font-heading text-4xl md:text-5xl font-bold tabular-nums tracking-[-0.04em] text-[#09090B]">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              {stat.description ? (
                <p className="text-xs text-[#52525B] leading-relaxed">{stat.description}</p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;
