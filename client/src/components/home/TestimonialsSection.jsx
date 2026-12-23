import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';

const TestimonialsSection = ({ testimonials = [], sectionConfig }) => {
  const [index, setIndex] = useState(0);
  if (!testimonials || testimonials.length === 0) return null;

  const active = testimonials[index] || testimonials[0];

  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-32 bg-white text-[#09090B] border-y border-[#E4E4E7]"
    >
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <SectionHeading
            subtitle={sectionConfig?.subtitle || 'Client Voices'}
            heading={sectionConfig?.heading || 'What Clients Say'}
            description={sectionConfig?.description}
            className="mb-0"
          />
          {testimonials.length > 1 ? (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
                }
                className="w-11 h-11 rounded-full border border-[#D4D4D8] bg-white text-[#09090B] hover:bg-[#09090B] hover:text-white hover:border-[#09090B] flex items-center justify-center transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
                className="w-11 h-11 rounded-full border border-[#D4D4D8] bg-white text-[#09090B] hover:bg-[#09090B] hover:text-white hover:border-[#09090B] flex items-center justify-center transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ) : null}
        </div>

        <div className="aww-beam rounded-3xl">
          <div className="aww-beam-inner rounded-[23px] p-8 md:p-14 relative overflow-hidden">
            <Quote className="absolute top-8 right-8 w-16 h-16 text-[#E4E4E7] pointer-events-none" />
            <AnimatePresence mode="wait">
              <motion.div
                key={active._id || index}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.28 }}
                className="space-y-7 max-w-4xl"
              >
                <div className="flex items-center gap-1.5 text-[#09090B]">
                  {Array.from({ length: active.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <blockquote className="font-heading text-2xl sm:text-3xl md:text-4xl font-medium text-[#09090B] leading-[1.24] tracking-[-0.03em]">
                  &ldquo;{active.review}&rdquo;
                </blockquote>

                <div className="flex items-center gap-4 pt-2">
                  {active.clientImage?.url ? (
                    <img
                      src={active.clientImage.url}
                      alt={active.clientName}
                      className="w-12 h-12 rounded-full object-cover border border-[#E4E4E7]"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[#09090B] text-white font-heading font-bold flex items-center justify-center uppercase">
                      {(active.clientName || 'C').slice(0, 1)}
                    </div>
                  )}
                  <div>
                    <p className="font-heading font-bold text-[#09090B] text-base">
                      {active.clientName}
                    </p>
                    <p className="text-xs text-[#52525B]">
                      {[active.designation, active.companyName].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
