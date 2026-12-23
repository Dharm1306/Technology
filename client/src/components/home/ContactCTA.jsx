import React from 'react';
import { motion } from 'framer-motion';
import InquiryForm from '../contact/InquiryForm';
import ContactInformation from '../contact/ContactInformation';

const ContactCTA = ({
  sectionConfig,
  footer,
  company,
  services = [],
  platforms = [],
  socialLinks = [],
}) => {
  const heading = sectionConfig?.heading || "Let's Build Something Amazing";
  const subtitle = sectionConfig?.subtitle || 'Start a Project';
  const description =
    sectionConfig?.description ||
    footer?.subHeading ||
    'Share your goals and our team will respond with architecture guidance, timeline, and a tailored quote.';

  return (
    <section
      id="contact"
      className="relative bg-white text-[#09090B] py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 aww-grid aww-grid-mask opacity-55 pointer-events-none" />

      <div className="section-container relative z-10 space-y-12 md:space-y-16">
        <div className="max-w-3xl space-y-5">
          {subtitle ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-white px-3.5 py-1 font-accent text-[11px] font-medium uppercase tracking-[0.16em] text-[#52525B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#09090B]" />
              {subtitle}
            </span>
          ) : null}

          <motion.h2
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.02] tracking-[-0.045em] text-[#09090B]"
          >
            {heading}
          </motion.h2>

          {description ? (
            <p className="text-[#52525B] text-base md:text-lg leading-relaxed max-w-2xl">
              {description}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <InquiryForm services={services} />
          </div>
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <ContactInformation
              company={company}
              platforms={platforms}
              socialLinks={socialLinks}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
