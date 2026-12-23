import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageTransition from '../components/animations/PageTransition';
import PageHero from '../components/common/PageHero';
import ServiceDetailsView from '../components/services/ServiceDetails';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import { useFetch } from '../hooks/useFetch';
import { fetchServiceBySlug } from '../services/serviceService';
import { useSEO } from '../hooks/useSEO';

const ServiceDetails = () => {
  const { slug } = useParams();
  const { data: service, loading, error, refetch } = useFetch(
    () => fetchServiceBySlug(slug),
    [slug]
  );

  useSEO({
    override: service?.seo?.metaTitle ? service.seo : null,
    fallbackTitle: service?.name || 'Service Details',
  });

  return (
    <PageTransition>
      <PageHero
        eyebrow="Service"
        title={service?.name || 'Service Details'}
        description={service?.shortDescription || ''}
        compact
      >
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs font-accent uppercase tracking-[0.12em] text-[#52525B] hover:text-[#09090B] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Services
        </Link>
      </PageHero>

      <div className="bg-white py-20 md:py-28">
        <div className="section-container">
          {loading ? (
            <Loader />
          ) : error || !service ? (
            <ErrorState
              message={error || 'Requested service was not found.'}
              onRetry={refetch}
            />
          ) : (
            <ServiceDetailsView service={service} />
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default ServiceDetails;
