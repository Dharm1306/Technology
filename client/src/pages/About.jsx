import React from 'react';
import PageTransition from '../components/animations/PageTransition';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import StatisticsSection from '../components/home/StatisticsSection';
import BenefitsSection from '../components/home/BenefitsSection';
import ProcessSection from '../components/home/ProcessSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import DynamicIcon from '../components/common/DynamicIcon';
import ParallaxImage from '../components/animations/ParallaxImage';
import SpotlightTiltCard from '../components/animations/SpotlightTiltCard';
import { useHomepage } from '../hooks/useHomepage';
import { useFetch } from '../hooks/useFetch';
import { fetchPublicResource } from '../services/homepageService';
import { useSEO } from '../hooks/useSEO';
import { sanitizeHref } from '../utils/validateUrl';

const About = () => {
  const { siteData, loading } = useHomepage();
  const { data: teamRes } = useFetch(() => fetchPublicResource('team', { limit: 50 }), []);
  const team = teamRes?.data || [];

  useSEO({
    pageKey: 'about',
    fallbackTitle: siteData?.company?.companyName
      ? `About | ${siteData.company.companyName}`
      : 'About',
  });

  if (loading && !siteData) return <Loader fullScreen />;

  const about = siteData?.about;
  const company = siteData?.company;

  return (
    <PageTransition>
      <PageHero
        eyebrow={about?.subHeading || company?.tagline || 'About'}
        title={about?.heading || company?.companyName || ''}
        description={about?.introduction || company?.aboutCompany}
      />

      <div className="bg-white text-[#09090B] py-20 md:py-28">
        <div className="section-container">
          {!about && !company?.aboutCompany ? (
            <EmptyState title="About information has not been published yet." />
          ) : (
            <div className="space-y-16">
              <div className="relative isolate rounded-3xl overflow-hidden border border-[#E2E8F0] bg-white shadow-[0_16px_42px_rgba(79,70,229,0.08)]">
                <ParallaxImage
                  src={about?.images?.[0]?.url || '/images/code-engineering.jpg'}
                  alt={about?.images?.[0]?.altText || 'Modular software engineering and system architecture'}
                  className="aspect-[16/7]"
                  speed={34}
                />
                {!about?.images?.[0]?.url ? (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: 'linear-gradient(125deg, #2563EB 0%, #6366F1 48%, #06B6D4 100%)',
                        mixBlendMode: 'color',
                        opacity: 0.9,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: 'linear-gradient(125deg, #2563EB 0%, #6366F1 48%, #06B6D4 100%)',
                        mixBlendMode: 'soft-light',
                        opacity: 0.36,
                      }}
                    />
                  </>
                ) : null}
              </div>

              {about?.mission || company?.mission || about?.vision || company?.vision ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {about?.mission || company?.mission ? (
                    <SpotlightTiltCard className="p-8 md:p-10 space-y-3">
                      <span className="font-accent text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                        01 / Mission
                      </span>
                      <p className="text-[#3F3F46] text-base leading-relaxed">
                        {about?.mission || company?.mission}
                      </p>
                    </SpotlightTiltCard>
                  ) : null}
                  {about?.vision || company?.vision ? (
                    <SpotlightTiltCard className="p-8 md:p-10 space-y-3">
                      <span className="font-accent text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                        02 / Vision
                      </span>
                      <p className="text-[#3F3F46] text-base leading-relaxed">
                        {about?.vision || company?.vision}
                      </p>
                    </SpotlightTiltCard>
                  ) : null}
                </div>
              ) : null}

              {about?.coreValues?.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {about.coreValues.map((val, idx) => (
                    <SpotlightTiltCard key={`${val.title}-${idx}`} className="p-7 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-11 h-11 rounded-xl bg-[#FAFAFA] border border-[#E4E4E7] flex items-center justify-center">
                          <DynamicIcon
                            name={val.icon}
                            className="w-5 h-5 text-[#09090B]"
                            fallback="Layers"
                          />
                        </div>
                        <span className="font-accent text-[10px] text-[#71717A] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="font-heading text-xl font-bold text-[#09090B]">{val.title}</h3>
                      <p className="text-sm text-[#52525B] leading-relaxed">{val.description}</p>
                    </SpotlightTiltCard>
                  ))}
                </div>
              ) : null}

              {about?.developmentApproach || about?.whyChooseUs ? (
                <div className="aww-card rounded-3xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                  {about?.developmentApproach ? (
                    <div className="space-y-2.5">
                      <span className="font-accent text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                        Development Approach
                      </span>
                      <p className="font-heading text-lg font-medium text-[#09090B] leading-relaxed">
                        {about.developmentApproach}
                      </p>
                    </div>
                  ) : null}
                  {about?.whyChooseUs ? (
                    <div className="space-y-2.5">
                      <span className="font-accent text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                        Why Choose Us
                      </span>
                      <p className="text-sm text-[#52525B] leading-relaxed">
                        {about.whyChooseUs}
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}

              {about?.founder?.name || company?.founder?.name ? (
                <div className="aww-beam rounded-3xl">
                  <div className="aww-beam-inner rounded-[23px] p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    {about?.founder?.image?.url || company?.founder?.image?.url ? (
                      <div className="md:col-span-4">
                        <img
                          src={about?.founder?.image?.url || company?.founder?.image?.url}
                          alt={about?.founder?.name || company?.founder?.name}
                          className="w-full rounded-2xl border border-[#E4E4E7] aspect-square object-cover"
                        />
                      </div>
                    ) : null}
                    <div
                      className={
                        about?.founder?.image?.url || company?.founder?.image?.url
                          ? 'md:col-span-8 space-y-4'
                          : 'md:col-span-12 space-y-4'
                      }
                    >
                      <span className="font-accent text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                        Founder
                      </span>
                      <h2 className="font-heading text-3xl font-bold text-[#09090B]">
                        {about?.founder?.name || company?.founder?.name}
                      </h2>
                      <p className="text-sm text-[#52525B]">
                        {about?.founder?.title || company?.founder?.title}
                      </p>
                      {about?.founder?.bio || company?.founder?.bio ? (
                        <p className="text-[#3F3F46] leading-relaxed">
                          {about?.founder?.bio || company?.founder?.bio}
                        </p>
                      ) : null}
                      {about?.founder?.quote || company?.founder?.quote ? (
                        <blockquote className="text-base italic text-[#09090B] border-l-2 border-[#09090B] pl-4">
                          &ldquo;{about?.founder?.quote || company?.founder?.quote}&rdquo;
                        </blockquote>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}

              {team.length > 0 ? (
                <div className="space-y-8">
                  <SectionHeading
                    subtitle="Team"
                    heading="People Behind the Craft"
                    className="mb-8"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {team.map((member) => (
                      <SpotlightTiltCard key={member._id} className="p-6 space-y-4">
                        {member.profileImage?.url ? (
                          <img
                            src={member.profileImage.url}
                            alt={member.name}
                            className="w-full rounded-xl aspect-square object-cover border border-[#E4E4E7]"
                            loading="lazy"
                          />
                        ) : null}
                        <div>
                          <h3 className="font-heading text-xl font-bold text-[#09090B]">
                            {member.name}
                          </h3>
                          <p className="text-[11px] text-[#71717A] font-accent uppercase tracking-[0.14em]">
                            {member.designation}
                          </p>
                        </div>
                        {member.biography ? (
                          <p className="text-sm text-[#52525B] leading-relaxed">
                            {member.biography}
                          </p>
                        ) : null}
                        {member.skills?.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {member.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2.5 py-0.5 rounded-full border border-[#E4E4E7] bg-white font-accent text-[10px] text-[#3F3F46]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        ) : null}
                        {member.socialLinks?.length > 0 ? (
                          <div className="flex flex-wrap gap-3 pt-1">
                            {member.socialLinks.map((s) => (
                              <a
                                key={s.platform}
                                href={sanitizeHref(s.url)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-medium text-[#09090B] hover:opacity-70 underline underline-offset-4"
                              >
                                {s.platform}
                              </a>
                            ))}
                          </div>
                        ) : null}
                      </SpotlightTiltCard>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>

      <StatisticsSection statistics={siteData?.statistics || []} />
      <ProcessSection
        processSteps={siteData?.processSteps || []}
        sectionConfig={
          (siteData?.sections || []).find((s) => s.sectionKey === 'process') || {
            subtitle: 'Process',
            heading: 'How We Work',
          }
        }
      />
      <BenefitsSection
        benefits={siteData?.benefits || []}
        sectionConfig={
          (siteData?.sections || []).find((s) => s.sectionKey === 'benefits') || {
            subtitle: 'Benefits',
            heading: 'Why Partner With Us',
          }
        }
      />
      <TestimonialsSection
        testimonials={siteData?.testimonials || []}
        sectionConfig={
          (siteData?.sections || []).find((s) => s.sectionKey === 'testimonials') || {
            subtitle: 'Testimonials',
            heading: 'What Our Clients Say',
          }
        }
      />
    </PageTransition>
  );
};

export default About;
