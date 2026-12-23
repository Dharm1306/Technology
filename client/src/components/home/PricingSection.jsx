import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import { formatCurrency } from '../../utils/formatCurrency';

const PricingSection = ({ pricing = [], sectionConfig }) => {
  if (!pricing || pricing.length === 0) return null;
  const useBalancedFive = pricing.length === 5;

  return (
    <section className="py-24 md:py-32 bg-white text-[#09090B]">
      <div className="section-container">
        <SectionHeading
          subtitle={sectionConfig?.subtitle || 'Pricing'}
          heading={sectionConfig?.heading || 'Transparent Packages'}
          description={sectionConfig?.description}
        />

        <div
          className={
            useBalancedFive
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          }
        >
          {pricing.map((pkg, idx) => {
            const popular = Boolean(pkg.isPopular);
            const spanClass = useBalancedFive
              ? idx < 3
                ? 'lg:col-span-2'
                : 'lg:col-span-3'
              : '';

            const inner = (
              <div
                className={`p-7 md:p-8 flex flex-col justify-between gap-8 h-full rounded-[23px] ${
                  popular ? 'aww-beam-inner' : 'aww-card rounded-3xl border border-[#E4E4E7]'
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-[#09090B]">
                        {pkg.packageName}
                      </h3>
                      {pkg.service ? (
                        <p className="font-accent text-[10px] uppercase tracking-[0.14em] text-[#71717A] mt-1">
                          {pkg.service}
                        </p>
                      ) : null}
                    </div>
                    {popular ? (
                      <span className="px-3 py-1 rounded-full bg-gradient-brand text-white font-accent text-[10px] font-bold uppercase tracking-wider shrink-0">
                        Popular
                      </span>
                    ) : null}
                  </div>

                  {pkg.description ? (
                    <p className="text-sm text-[#52525B] leading-relaxed">{pkg.description}</p>
                  ) : null}

                  <div className="pb-6 border-b border-[#E4E4E7]">
                    <span className="font-accent text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                      Starting at
                    </span>
                    <div className="font-heading text-4xl font-bold mt-1 tabular-nums text-gradient-brand">
                      {formatCurrency(pkg.price, pkg.currency)}
                    </div>
                    <p className="text-xs mt-1.5 font-accent text-[#52525B]">
                      {pkg.deliveryTime}
                      {pkg.revisions ? ` · ${pkg.revisions}` : ''}
                    </p>
                  </div>

                  {pkg.features?.length > 0 ? (
                    <ul className="space-y-3">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-[#27272A]">
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#4F46E5]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                <Button
                  to={`/contact?service=${encodeURIComponent(pkg.service || pkg.packageName)}`}
                  variant={popular ? 'primary' : 'outline'}
                  className="w-full"
                >
                  Get a Quote <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            );

            return popular ? (
              <div key={pkg._id || pkg.packageName} className={`${spanClass} aww-beam rounded-3xl`}>
                {inner}
              </div>
            ) : (
              <div key={pkg._id || pkg.packageName} className={spanClass}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
