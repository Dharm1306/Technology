import React from 'react';
import { useSearchParams } from 'react-router-dom';
import PageTransition from '../components/animations/PageTransition';
import PageHero from '../components/common/PageHero';
import InquiryForm from '../components/contact/InquiryForm';
import ContactInformation from '../components/contact/ContactInformation';
import { useHomepage } from '../hooks/useHomepage';
import { useSEO } from '../hooks/useSEO';

const Contact = () => {
  const { siteData } = useHomepage();
  const [searchParams] = useSearchParams();
  const selectedService = searchParams.get('service') || '';
  const sectionConfig = (siteData?.sections || []).find((s) => s.sectionKey === 'contact_cta');

  useSEO({
    pageKey: 'contact',
    fallbackTitle: siteData?.company?.companyName
      ? `Contact | ${siteData.company.companyName}`
      : 'Contact',
  });

  return (
    <PageTransition>
      <PageHero
        eyebrow={sectionConfig?.subtitle || 'Contact'}
        title={sectionConfig?.heading || "Let's Build Something Amazing"}
        description={sectionConfig?.description || ''}
      />

      <div className="bg-white py-16 md:py-24">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <InquiryForm
                services={siteData?.services || []}
                defaultService={selectedService}
              />
            </div>
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <ContactInformation
                company={siteData?.company}
                platforms={siteData?.platforms || []}
                socialLinks={siteData?.socialLinks || []}
              />
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Contact;
