import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import ServiceCard from '../services/ServiceCard';

const ServicesSection = ({ services = [], sectionConfig, limit = 9 }) => {
  if (!services || services.length === 0) return null;

  return (
    <section
      id="services"
      className="relative py-24 md:py-32 bg-white text-[#09090B] border-y border-[#E4E4E7]"
    >
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            subtitle={sectionConfig?.subtitle || 'Services'}
            heading={sectionConfig?.heading || 'Digital Craft & Engineering Services'}
            description={sectionConfig?.description}
            className="mb-0"
          />
          <Button
            to={sectionConfig?.buttonUrl || '/services'}
            variant="outline"
            className="shrink-0"
          >
            {sectionConfig?.buttonText || 'All Services'} <ArrowUpRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, limit).map((service, idx) => (
            <ServiceCard key={service._id || service.slug} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
