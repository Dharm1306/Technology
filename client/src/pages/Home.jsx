import React from 'react';
import PageTransition from '../components/animations/PageTransition';
import HeroSection from '../components/home/HeroSection';
import ScrollVisualShowcase from '../components/home/ScrollVisualShowcase';
import TopicBarsDirectory from '../components/home/TopicBarsDirectory';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import { useHomepage } from '../hooks/useHomepage';
import { useSEO } from '../hooks/useSEO';

const Home = () => {
  const { siteData, loading } = useHomepage();

  useSEO({
    override: siteData?.seo || null,
    fallbackTitle: siteData?.company?.companyName || '',
  });

  if (loading && !siteData) {
    return <Loader fullScreen />;
  }

  if (!siteData) {
    return (
      <div className="section-container pt-36 pb-24">
        <EmptyState
          title="No content available yet"
          description="Add content through the Admin Dashboard to populate your website."
        />
      </div>
    );
  }

  return (
    <PageTransition>
      <HeroSection hero={siteData.hero} company={siteData.company} />
      <ScrollVisualShowcase />
      <TopicBarsDirectory siteData={siteData} />
    </PageTransition>
  );
};

export default Home;
