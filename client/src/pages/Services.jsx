import React from 'react';
import PageTransition from '../components/animations/PageTransition';
import PageHero from '../components/common/PageHero';
import ServiceCard from '../components/services/ServiceCard';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import { useServices } from '../hooks/useServices';
import { useSEO } from '../hooks/useSEO';
import { useHomepage } from '../hooks/useHomepage';

const Services = () => {
  const { siteData } = useHomepage();
  const { data, loading, error, refetch } = useServices({ limit: 50 });
  const services = data?.data || [];
  const sectionConfig = (siteData?.sections || []).find((s) => s.sectionKey === 'services');

  useSEO({
    pageKey: 'services',
    fallbackTitle: siteData?.company?.companyName
      ? `Services | ${siteData.company.companyName}`
      : 'Services',
  });

  return (
    <PageTransition>
      <PageHero
        eyebrow={sectionConfig?.subtitle || 'Services'}
        title={sectionConfig?.heading || 'Services'}
        description={sectionConfig?.description || ''}
      />

      <div className="bg-white py-20 md:py-28">
        <div className="section-container">
          {loading ? (
            <Loader />
          ) : error ? (
            <ErrorState message={error} onRetry={refetch} />
          ) : services.length === 0 ? (
            <EmptyState
              title="No services published yet"
              description="Add and activate services from the Admin Dashboard."
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, idx) => (
                <ServiceCard key={service._id} service={service} index={idx} />
              ))}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default Services;
