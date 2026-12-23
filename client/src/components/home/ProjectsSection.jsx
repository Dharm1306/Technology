import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import EmptyState from '../common/EmptyState';
import ProjectCard from '../projects/ProjectCard';

const ProjectsSection = ({ projects = [], sectionConfig }) => {
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = useMemo(
    () => Array.from(new Set(projects.map((p) => p.category).filter(Boolean))),
    [projects]
  );

  const filtered = useMemo(() => {
    if (!selectedCategory) return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section id="projects" className="relative py-24 md:py-32 bg-white text-[#09090B]">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            subtitle={sectionConfig?.subtitle || 'Selected Work'}
            heading={sectionConfig?.heading || 'Featured Projects'}
            description={sectionConfig?.description}
            className="mb-0"
          />
          <Button
            to={sectionConfig?.buttonUrl || '/projects'}
            variant="outline"
            className="shrink-0"
          >
            {sectionConfig?.buttonText || 'All Projects'} <ArrowUpRight className="w-4 h-4" />
          </Button>
        </div>

        {categories.length > 0 ? (
          <div className="flex flex-wrap gap-2.5 mb-12">
            {[
              { key: '', label: `All (${projects.length})` },
              ...categories.map((c) => ({ key: c, label: c })),
            ].map((tab) => {
              const active = selectedCategory === tab.key;
              return (
                <button
                  key={tab.key || 'all'}
                  type="button"
                  onClick={() => setSelectedCategory(tab.key)}
                  className={`relative px-4 py-2 rounded-full font-accent text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    active ? 'text-white' : 'text-[#52525B] hover:text-[#09090B]'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="whiteProjectFilter"
                      className="absolute inset-0 rounded-full bg-[#09090B]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  ) : (
                    <span className="absolute inset-0 rounded-full border border-[#D4D4D8] bg-white" />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        ) : null}

        {filtered.length === 0 ? (
          <EmptyState
            title="No featured projects published yet"
            description="Add and publish case studies inside the Admin Dashboard to showcase them here."
          />
        ) : (
          <div className="space-y-10 md:space-y-14">
            {filtered.slice(0, 6).map((project, idx) => (
              <ProjectCard
                key={project._id || project.slug}
                project={project}
                index={idx}
                featuredLayout
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
