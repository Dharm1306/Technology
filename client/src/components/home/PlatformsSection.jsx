import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import SpotlightTiltCard from '../animations/SpotlightTiltCard';
import { trackPlatformClick } from '../../services/homepageService';
import { sanitizeHref } from '../../utils/validateUrl';

const PlatformsSection = ({ platforms = [], sectionConfig }) => {
  if (!platforms || platforms.length === 0) return null;

  const handlePlatformClick = async (platform) => {
    const safeUrl = sanitizeHref(platform.profileUrl);
    if (safeUrl !== '#') {
      window.open(safeUrl, '_blank', 'noopener,noreferrer');
    }
    try {
      await trackPlatformClick(platform._id);
    } catch {
      // non-blocking
    }
  };

  return (
    <section className="py-24 md:py-32 bg-white text-[#09090B]">
      <div className="section-container">
        <SectionHeading
          subtitle={sectionConfig?.subtitle || 'Platforms'}
          heading={sectionConfig?.heading || 'Work With Us'}
          description={sectionConfig?.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {platforms.map((platform) => (
            <button
              key={platform._id || platform.name}
              type="button"
              onClick={() => handlePlatformClick(platform)}
              className="text-left group"
            >
              <SpotlightTiltCard className="p-7 flex flex-col justify-between gap-6 h-full">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {platform.logo?.url ? (
                        <img
                          src={platform.logo.url}
                          alt={platform.logo.altText || platform.name}
                          className="w-11 h-11 rounded-xl object-contain bg-[#FAFAFA] p-1.5 border border-[#E4E4E7]"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-[#09090B] flex items-center justify-center font-heading font-bold text-sm uppercase text-white">
                          {platform.name.slice(0, 2)}
                        </div>
                      )}
                      <div>
                        <h3 className="font-heading text-lg font-bold text-[#09090B]">
                          {platform.name}
                        </h3>
                        <span className="font-accent text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                          {platform.platformType}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[#71717A] group-hover:text-[#09090B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  {platform.description ? (
                    <p className="text-sm text-[#52525B] leading-relaxed">{platform.description}</p>
                  ) : null}
                </div>

                <span className="font-accent text-xs uppercase tracking-[0.12em] text-[#09090B] underline underline-offset-4">
                  {platform.buttonText || platform.name}
                </span>
              </SpotlightTiltCard>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformsSection;
