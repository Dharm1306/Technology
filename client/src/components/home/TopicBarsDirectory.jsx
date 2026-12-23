import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';

const ACCENTS = [
  { num: 'text-[#2563EB]', pill: 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]' },
  { num: 'text-[#7C3AED]', pill: 'bg-[#F5F3FF] border-[#DDD6FE] text-[#6D28D9]' },
  { num: 'text-[#0891B2]', pill: 'bg-[#ECFEFF] border-[#A5F3FC] text-[#0E7490]' },
  { num: 'text-[#059669]', pill: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]' },
  { num: 'text-[#DB2777]', pill: 'bg-[#FDF2F8] border-[#FBCFE8] text-[#BE185D]' },
  { num: 'text-[#EA580C]', pill: 'bg-[#FFF7ED] border-[#FED7AA] text-[#C2410C]' },
];

const TopicBarsDirectory = ({ siteData }) => {
  const [hoveredKey, setHoveredKey] = useState('about');
  const [expandedKey, setExpandedKey] = useState('');

  const topics = useMemo(() => {
    const services = siteData?.services || [];
    const projects = siteData?.featuredProjects || [];
    const technologies = siteData?.technologies || [];
    const benefits = siteData?.benefits || [];
    const pricing = siteData?.pricing || [];
    const blogs = siteData?.blogs || [];
    const sectionMap = {};
    (siteData?.sections || []).forEach((s) => {
      sectionMap[s.sectionKey] = s;
    });

    const list = [
      {
        key: 'about',
        title: 'About Us',
        subtitle: sectionMap.about?.heading || siteData?.about?.subHeading || 'Studio & philosophy',
        to: '/about',
        countLabel: siteData?.company?.foundedYear ? `Est. ${siteData.company.foundedYear}` : '',
        image: siteData?.about?.images?.[0]?.url || '/images/code-engineering.jpg',
        tags: (siteData?.about?.coreValues || []).map((v) => v.title).slice(0, 4),
      },
      {
        key: 'services',
        title: 'Services',
        subtitle: sectionMap.services?.heading || 'Engineering capabilities',
        to: '/services',
        countLabel: services.length > 0 ? `${services.length} Services` : '',
        image: '/images/devices-showcase.jpg',
        tags: services.map((s) => s.name).slice(0, 6),
      },
      {
        key: 'projects',
        title: 'Projects',
        subtitle: sectionMap.projects?.heading || 'Selected case studies',
        to: '/projects',
        countLabel: projects.length > 0 ? `${projects.length} Published` : 'Case Studies',
        image: projects[0]?.thumbnail?.url || '/images/projects-ui.jpg',
        tags: projects.map((p) => p.title).slice(0, 4),
      },
      {
        key: 'technologies',
        title: 'Technologies',
        subtitle: sectionMap.technologies?.heading || 'Core engineering stack',
        to: '/technologies',
        countLabel: technologies.length > 0 ? `${technologies.length} Tools` : '',
        image: '/images/cloud-systems.jpg',
        tags: technologies.map((t) => t.name).slice(0, 8),
      },
    ];

    if (benefits.length > 0) {
      list.push({
        key: 'benefits',
        title: 'Why Choose Us',
        subtitle: sectionMap.benefits?.heading || 'Engineering standards',
        to: '/about',
        countLabel: `${benefits.length} Strengths`,
        image: '/images/mobile-tech.jpg',
        tags: benefits.map((b) => b.title).slice(0, 6),
      });
    }

    if (pricing.length > 0) {
      list.push({
        key: 'pricing',
        title: 'Pricing',
        subtitle: sectionMap.pricing?.heading || 'Development packages',
        to: '/pricing',
        countLabel: `${pricing.length} Packages`,
        image: '/images/devices-showcase.jpg',
        tags: pricing.map((p) => p.packageName).slice(0, 5),
      });
    }

    if (blogs.length > 0) {
      list.push({
        key: 'blog',
        title: 'Journal',
        subtitle: sectionMap.blog?.heading || 'Articles & notes',
        to: '/blog',
        countLabel: `${blogs.length} Posts`,
        image: '/images/projects-ui.jpg',
        tags: blogs.map((b) => b.title).slice(0, 3),
      });
    }

    list.push({
      key: 'contact',
      title: 'Contact',
      subtitle: sectionMap.contact_cta?.heading || "Let's Build Something Amazing",
      to: '/contact',
      countLabel: 'Inquiry Form',
      image: '/images/hero-tech.jpg',
      tags: ['Start a Project', 'Request a Quote'],
    });

    return list;
  }, [siteData]);

  const activeTopic = topics.find((t) => t.key === hoveredKey) || topics[0];

  return (
    <section
      id="explore-topics"
      className="relative bg-white text-[#0F172A] py-20 md:py-28 overflow-hidden"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3.5 py-1 font-accent text-[11px] font-medium uppercase tracking-[0.16em] text-[#4338CA]">
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-brand" />
                Directory
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-[42px] font-bold leading-[1.05] tracking-[-0.04em] text-[#0F172A]">
                Explore by <span className="text-gradient-brand">Topic</span>
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Select any bar to glance at its highlights, or open the dedicated page for full details.
              </p>
            </div>

            {activeTopic?.image ? (
              <div className="hidden lg:block rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white aspect-[4/3] relative isolate shadow-[0_14px_38px_rgba(79,70,229,0.1)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeTopic.key + activeTopic.image}
                    src={activeTopic.image}
                    alt={activeTopic.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      filter:
                        activeTopic.key === 'contact'
                          ? 'saturate(1.25)'
                          : 'contrast(1.12) saturate(1.1)',
                    }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                {activeTopic.key !== 'contact' ? (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          activeTopic.key === 'about'
                            ? 'linear-gradient(135deg, #2563EB 0%, #6366F1 52%, #06B6D4 100%)'
                            : activeTopic.key === 'services' || activeTopic.key === 'pricing'
                              ? 'linear-gradient(135deg, #7C3AED 0%, #EC4899 55%, #3B82F6 100%)'
                              : activeTopic.key === 'projects' || activeTopic.key === 'blog'
                                ? 'linear-gradient(135deg, #06B6D4 0%, #2563EB 52%, #10B981 100%)'
                                : activeTopic.key === 'benefits'
                                  ? 'linear-gradient(135deg, #059669 0%, #2563EB 55%, #8B5CF6 100%)'
                                  : 'linear-gradient(135deg, #4F46E5 0%, #DB2777 52%, #F59E0B 100%)',
                        mixBlendMode: 'color',
                        opacity: 0.9,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          activeTopic.key === 'about'
                            ? 'linear-gradient(135deg, #2563EB 0%, #6366F1 52%, #06B6D4 100%)'
                            : activeTopic.key === 'services' || activeTopic.key === 'pricing'
                              ? 'linear-gradient(135deg, #7C3AED 0%, #EC4899 55%, #3B82F6 100%)'
                              : activeTopic.key === 'projects' || activeTopic.key === 'blog'
                                ? 'linear-gradient(135deg, #06B6D4 0%, #2563EB 52%, #10B981 100%)'
                                : activeTopic.key === 'benefits'
                                  ? 'linear-gradient(135deg, #059669 0%, #2563EB 55%, #8B5CF6 100%)'
                                  : 'linear-gradient(135deg, #4F46E5 0%, #DB2777 52%, #F59E0B 100%)',
                        mixBlendMode: 'soft-light',
                        opacity: 0.38,
                      }}
                    />
                  </>
                ) : null}
                <div className="absolute bottom-3 left-3 z-10 rounded-full bg-white/95 backdrop-blur-md border border-[#C7D2FE] px-3 py-1 font-accent text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4338CA] shadow-sm">
                  {activeTopic.title}
                </div>
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-8 border-t border-[#E2E8F0]">
            {topics.map((topic, idx) => {
              const isExpanded = expandedKey === topic.key;
              const accent = ACCENTS[idx % ACCENTS.length];
              return (
                <div
                  key={topic.key}
                  onMouseEnter={() => setHoveredKey(topic.key)}
                  className="border-b border-[#E2E8F0] transition-colors hover:bg-[#F8FAFC]/80"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 px-2 sm:px-4">
                    <button
                      type="button"
                      onClick={() => {
                        setHoveredKey(topic.key);
                        setExpandedKey(isExpanded ? '' : topic.key);
                      }}
                      className="flex-1 flex items-start sm:items-center gap-4 sm:gap-6 text-left min-w-0"
                    >
                      <span className={`font-accent text-xs font-semibold tabular-nums pt-1.5 sm:pt-0 shrink-0 ${accent.num}`}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-[-0.03em]">
                            {topic.title}
                          </h3>
                          {topic.countLabel ? (
                            <span className={`px-2.5 py-0.5 rounded-full border font-accent text-[10px] font-medium uppercase tracking-[0.12em] ${accent.pill}`}>
                              {topic.countLabel}
                            </span>
                          ) : null}
                        </div>
                        <p className="text-sm text-[#475569] truncate">{topic.subtitle}</p>
                      </div>
                    </button>

                    <div className="flex items-center gap-2.5 pl-9 sm:pl-0 shrink-0">
                      <button
                        type="button"
                        aria-label={isExpanded ? `Collapse ${topic.title}` : `Preview ${topic.title}`}
                        onClick={() => {
                          setHoveredKey(topic.key);
                          setExpandedKey(isExpanded ? '' : topic.key);
                        }}
                        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                          isExpanded
                            ? 'bg-gradient-brand text-white border-transparent shadow-sm'
                            : 'bg-white text-[#4F46E5] border-[#CBD5E1] hover:border-[#4F46E5] hover:bg-[#EEF2FF]'
                        }`}
                      >
                        {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </button>

                      <Link
                        to={topic.to}
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand hover:brightness-110 text-white text-xs font-semibold px-4 py-2 shadow-[0_4px_14px_rgba(79,70,229,0.22)] transition-all whitespace-nowrap"
                      >
                        Open
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <div className="pl-11 sm:pl-14 pr-4 pb-6 flex flex-wrap items-center gap-2">
                          {topic.tags.length > 0 ? (
                            topic.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 rounded-full border border-[#E2E8F0] bg-white font-accent text-[11px] text-[#334155]"
                              >
                                {tag}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-[#64748B]">
                              No items published yet — add content from the Admin Dashboard.
                            </span>
                          )}
                          <Link
                            to={topic.to}
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full font-accent text-[11px] font-semibold underline underline-offset-4 hover:opacity-75 ${accent.num}`}
                          >
                            View full {topic.title.toLowerCase()} page →
                          </Link>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopicBarsDirectory;
