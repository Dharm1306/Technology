import React, { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

const FAQSection = ({ faqs = [], sectionConfig }) => {
  const [openIndex, setOpenIndex] = useState(0);
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="py-24 md:py-32 bg-white text-[#09090B]">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <SectionHeading
              subtitle={sectionConfig?.subtitle || 'FAQ'}
              heading={sectionConfig?.heading || 'Common Questions'}
              description={sectionConfig?.description}
              className="mb-4"
            />
            <Button to="/contact" variant="primary" size="sm">
              Contact <ArrowUpRight className="w-3.5 h-3.5" />
            </Button>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq._id || faq.question}
                  className={`rounded-2xl border bg-white transition-colors ${
                    isOpen ? 'border-[#09090B]' : 'border-[#E4E4E7] hover:border-[#A1A1AA]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-6 p-6 text-left group"
                  >
                    <span className="font-heading text-lg font-bold text-[#09090B]">
                      {faq.question}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all ${
                        isOpen
                          ? 'bg-[#09090B] text-white'
                          : 'border border-[#D4D4D8] bg-white text-[#09090B] group-hover:border-[#09090B]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 pr-14 text-sm md:text-[15px] text-[#52525B] leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
