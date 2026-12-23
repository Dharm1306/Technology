import React from 'react';
import PageTransition from '../components/animations/PageTransition';
import PageHero from '../components/common/PageHero';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import { useFetch } from '../hooks/useFetch';
import { fetchPublicResource } from '../services/homepageService';
import { formatDate } from '../utils/formatDate';
import { useSEO } from '../hooks/useSEO';

const Terms = () => {
  const { data: res, loading } = useFetch(
    () => fetchPublicResource('legal/terms-and-conditions'),
    []
  );
  const page = res?.data;

  useSEO({ fallbackTitle: page?.title || 'Terms and Conditions' });

  return (
    <PageTransition>
      <PageHero
        eyebrow="Legal"
        title={page?.title || 'Terms and Conditions'}
        description={
          page ? `Version ${page.version} · Effective ${formatDate(page.effectiveDate)}` : ''
        }
        compact
      />

      <div className="bg-white py-16 md:py-24">
        <div className="section-container max-w-4xl">
          {loading ? (
            <Loader />
          ) : !page ? (
            <EmptyState title="Terms and Conditions have not been published yet." />
          ) : (
            <article className="aww-card rounded-3xl p-8 md:p-12 text-[#3F3F46] leading-[1.85] whitespace-pre-line">
              {page.content}
            </article>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default Terms;
