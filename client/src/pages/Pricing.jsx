import React from 'react';
import PageTransition from '../components/animations/PageTransition';
import PageHero from '../components/common/PageHero';
import PricingSection from '../components/home/PricingSection';
import FAQSection from '../components/home/FAQSection';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';
import { useHomepage } from '../hooks/useHomepage';
import { useSEO } from '../hooks/useSEO';

const Pricing = () => {
  const { siteData, loading } = useHomepage();
  const pricingConfig = (siteData?.sections || []).find((s) => s.sectionKey === 'pricing');
  const faqConfig = (siteData?.sections || []).find((s) => s.sectionKey === 'faqs');

  useSEO({
    pageKey: 'pricing',
    fallbackTitle: siteData?.company?.companyName
      ? `Pricing | ${siteData.company.companyName}`
      : 'Pricing',
  });

  if (loading && !siteData) return <Loader fullScreen />;

  return (
    <PageTransition>
      <PageHero
        eyebrow={pricingConfig?.subtitle || 'Pricing'}
        title={pricingConfig?.heading || 'Pricing'}
        description={pricingConfig?.description || ''}
      />
      {siteData?.pricing?.length > 0 ? (
        <PricingSection pricing={siteData.pricing} sectionConfig={{ subtitle: 'Packages' }} />
      ) : (
        <div className="bg-white py-20">
          <div className="section-container">
            <EmptyState title="No pricing packages published yet" />
          </div>
        </div>
      )}
      <FAQSection
        faqs={siteData?.faqs || []}
        sectionConfig={faqConfig || { subtitle: 'FAQ', heading: 'Frequently Asked Questions' }}
      />
    </PageTransition>
  );
};

export default Pricing;
