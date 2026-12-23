import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/animations/PageTransition';
import PageHero from '../components/common/PageHero';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import SpotlightTiltCard from '../components/animations/SpotlightTiltCard';
import { useFetch } from '../hooks/useFetch';
import { fetchPublicResource } from '../services/homepageService';
import { useSEO } from '../hooks/useSEO';
import { useHomepage } from '../hooks/useHomepage';

const CAT_BADGES = {
  frontend: 'bg-[#EFF6FF] border-[#BFDBFE] text-[#2563EB]',
  mobile: 'bg-[#F5F3FF] border-[#DDD6FE] text-[#7C3AED]',
  backend: 'bg-[#ECFEFF] border-[#A5F3FC] text-[#0891B2]',
  database: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#059669]',
  tools: 'bg-[#FFF7ED] border-[#FED7AA] text-[#EA580C]',
  cloud: 'bg-[#FDF2F8] border-[#FBCFE8] text-[#DB2777]',
};

const Technologies = () => {
  const { siteData } = useHomepage();
  const [category, setCategory] = useState('');
  const { data, loading, error, refetch } = useFetch(
    () => fetchPublicResource('technologies', { limit: 100 }),
    []
  );

  const items = data?.data || [];
  const categories = useMemo(
    () => Array.from(new Set(items.map((t) => t.category).filter(Boolean))),
    [items]
  );
  const filtered = category ? items.filter((t) => t.category === category) : items;
  const sectionConfig = (siteData?.sections || []).find((s) => s.sectionKey === 'technologies');

  useSEO({
    pageKey: 'technologies',
    fallbackTitle: siteData?.company?.companyName
      ? `Technologies | ${siteData.company.companyName}`
      : 'Technologies',
  });

  return (
    <PageTransition>
      <PageHero
        eyebrow={sectionConfig?.subtitle || 'Technologies'}
        title={sectionConfig?.heading || 'Technologies'}
        description={sectionConfig?.description || ''}
      />

      <div className="bg-white py-16 md:py-24">
        <div className="section-container">
          {categories.length > 0 ? (
            <div className="flex flex-wrap gap-2.5 mb-10">
              {[
                { key: '', label: `All (${items.length})` },
                ...categories.map((c) => ({ key: c, label: c })),
              ].map((tab) => {
                const active = category === tab.key;
                return (
                  <button
                    key={tab.key || 'all'}
                    type="button"
                    onClick={() => setCategory(tab.key)}
                    className={`relative px-4 py-2 rounded-full font-accent text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      active ? 'text-white' : 'text-[#475569] hover:text-[#4F46E5]'
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="techPageColorPill"
                        className="absolute inset-0 rounded-full bg-gradient-brand shadow-[0_4px_14px_rgba(79,70,229,0.28)]"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    ) : (
                      <span className="absolute inset-0 rounded-full border border-[#CBD5E1] bg-white" />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          {loading ? (
            <Loader />
          ) : error ? (
            <ErrorState message={error} onRetry={refetch} />
          ) : filtered.length === 0 ? (
            <EmptyState title="No technologies added yet" />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((tech) => {
                const badgeCls =
                  CAT_BADGES[(tech.category || '').toLowerCase()] ||
                  'bg-[#EEF2FF] border-[#C7D2FE] text-[#4338CA]';
                return (
                  <SpotlightTiltCard key={tech._id} className="p-6 space-y-3 h-full">
                    <div className="flex items-center gap-4">
                      {tech.logo?.url ? (
                        <div className="w-11 h-11 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-2 flex items-center justify-center shrink-0">
                          <img
                            src={tech.logo.url}
                            alt={tech.name}
                            className="w-full h-full object-contain"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div
                          className={`w-11 h-11 rounded-xl border flex items-center justify-center font-accent text-xs font-semibold shrink-0 ${badgeCls}`}
                        >
                          {tech.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <h3 className="font-heading text-lg font-bold text-[#0F172A]">{tech.name}</h3>
                        <span className="font-accent text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                          {tech.category}
                          {tech.experience ? ` · ${tech.experience}` : ''}
                        </span>
                      </div>
                    </div>
                    {tech.description ? (
                      <p className="text-sm text-[#475569] leading-relaxed">{tech.description}</p>
                    ) : null}
                  </SpotlightTiltCard>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default Technologies;
