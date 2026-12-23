import React from 'react';
import PageTransition from '../components/animations/PageTransition';
import PageHero from '../components/common/PageHero';
import PlatformsSection from '../components/home/PlatformsSection';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';
import { useHomepage } from '../hooks/useHomepage';
import { useSEO } from '../hooks/useSEO';

const WorkWithUs = () => {
  const { siteData, loading } = useHomepage();
  const sectionConfig = (siteData?.sections || []).find((s) => s.sectionKey === 'platforms');

  useSEO({
    pageKey: 'work-with-us',
    fallbackTitle: siteData?.company?.companyName
      ? `Work With Us | ${siteData.company.companyName}`
      : 'Work With Us',
  });

  if (loading && !siteData) return <Loader fullScreen />;

  const platforms = siteData?.platforms || [];

  return (
    <PageTransition>
      <PageHero
        eyebrow={sectionConfig?.subtitle || 'Work With Us'}
        title={sectionConfig?.heading || 'Work With Us'}
        description={sectionConfig?.description || ''}
      />
      {platforms.length > 0 ? (
        <PlatformsSection platforms={platforms} sectionConfig={{ subtitle: 'Platforms' }} />
      ) : (
        <div className="bg-white py-20">
          <div className="section-container">
            <EmptyState
              title="No platform links added yet"
              description="Add your verified platform URLs in the Admin Dashboard."
            />
          </div>
        </div>
      )}
    </PageTransition>
  );
};

export default WorkWithUs;
