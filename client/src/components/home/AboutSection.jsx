import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import DynamicIcon from '../common/DynamicIcon';
import ParallaxImage from '../animations/ParallaxImage';
import SpotlightTiltCard from '../animations/SpotlightTiltCard';

const AboutSection = ({ about, company, sectionConfig }) => {
  if (!about) return null;
  const primaryImage = about.images?.[0];

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-white text-[#09090B] overflow-hidden"
    >
      <div className="section-container relative z-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <SectionHeading
              subtitle={sectionConfig?.subtitle || about.subHeading || 'About Us'}
              heading={sectionConfig?.heading || about.heading}
              description={about.introduction}
              className="mb-4"
            />

            {about.mission || about.vision ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {about.mission ? (
                  <SpotlightTiltCard className="p-7 space-y-3 h-full">
                    <div className="flex items-center justify-between">
                      <span className="font-accent text-[10px] uppercase tracking-[0.18em] text-[#52525B]">
                        01 / Mission
                      </span>
                      <span className="w-2 h-2 rounded-full bg-[#09090B]" />
                    </div>
                    <p className="text-sm text-[#3F3F46] leading-relaxed">{about.mission}</p>
                  </SpotlightTiltCard>
                ) : null}
                {about.vision ? (
                  <SpotlightTiltCard className="p-7 space-y-3 h-full">
                    <div className="flex items-center justify-between">
                      <span className="font-accent text-[10px] uppercase tracking-[0.18em] text-[#52525B]">
                        02 / Vision
                      </span>
                      <span className="w-2 h-2 rounded-full bg-[#71717A]" />
                    </div>
                    <p className="text-sm text-[#3F3F46] leading-relaxed">{about.vision}</p>
                  </SpotlightTiltCard>
                ) : null}
              </div>
            ) : null}

            {about.ctaButton?.label && about.ctaButton?.url ? (
              <Button to={about.ctaButton.url} variant="outline">
                {about.ctaButton.label}
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            ) : null}
          </div>

          <div className="lg:col-span-5">
            {primaryImage?.url ? (
              <div className="rounded-2xl overflow-hidden border border-[#E4E4E7] shadow-[0_18px_46px_rgba(9,9,11,0.06)]">
                <ParallaxImage
                  src={primaryImage.url}
                  alt={primaryImage.altText || about.heading}
                  className="aspect-[4/3]"
                />
              </div>
            ) : (
              <div className="aww-beam rounded-3xl">
                <div className="aww-beam-inner rounded-[23px] p-8 md:p-10 space-y-6 relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-accent text-[10px] uppercase tracking-[0.18em] text-[#52525B]">
                      <Sparkles className="w-3.5 h-3.5 text-[#09090B]" />
                      Engineering Philosophy
                    </span>
                    {company?.foundedYear ? (
                      <span className="font-accent text-[10px] text-[#71717A] tabular-nums">
                        EST. {company.foundedYear}
                      </span>
                    ) : null}
                  </div>

                  {about.developmentApproach ? (
                    <p className="font-heading text-xl md:text-2xl font-semibold text-[#09090B] leading-snug tracking-[-0.02em]">
                      {about.developmentApproach}
                    </p>
                  ) : null}

                  {about.whyChooseUs ? (
                    <p className="text-sm text-[#52525B] leading-relaxed border-t border-[#E4E4E7] pt-5">
                      {about.whyChooseUs}
                    </p>
                  ) : null}

                  <div className="flex items-end gap-2 h-12 pt-2" aria-hidden="true">
                    {[38, 66, 52, 90, 74, 100, 62, 82].map((h, i) => (
                      <motion.span
                        key={i}
                        initial={{ scaleY: 0.35 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.65,
                          delay: i * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ height: `${h}%`, transformOrigin: 'bottom' }}
                        className="flex-1 rounded-full bg-gradient-to-t from-[#E4E4E7] via-[#71717A] to-[#09090B]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {about.coreValues?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.coreValues.map((val, idx) => (
              <SpotlightTiltCard key={`${val.title}-${idx}`} className="p-7 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-[#FAFAFA] border border-[#E4E4E7] flex items-center justify-center">
                    <DynamicIcon name={val.icon} className="w-5 h-5 text-[#09090B]" fallback="Layers" />
                  </div>
                  <span className="font-accent text-[11px] text-[#71717A] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold text-[#09090B]">{val.title}</h3>
                {val.description ? (
                  <p className="text-sm text-[#52525B] leading-relaxed">{val.description}</p>
                ) : null}
              </SpotlightTiltCard>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default AboutSection;
