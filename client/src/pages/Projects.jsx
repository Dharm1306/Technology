import React, { useMemo, useState } from 'react';
import PageTransition from '../components/animations/PageTransition';
import PageHero from '../components/common/PageHero';
import ProjectCard from '../components/projects/ProjectCard';
import ProjectFilters from '../components/projects/ProjectFilters';
import Pagination from '../components/common/Pagination';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import { useProjects } from '../hooks/useProjects';
import { useSEO } from '../hooks/useSEO';
import { useHomepage } from '../hooks/useHomepage';

const Projects = () => {
  const { siteData } = useHomepage();
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data, loading, error, refetch } = useProjects({
    page,
    limit: 9,
    ...(category ? { category } : {}),
    ...(search.trim() ? { search: search.trim() } : {}),
  });

  const { data: allRes } = useProjects({ limit: 100 });
  const categories = useMemo(() => {
    const items = allRes?.data || [];
    return Array.from(new Set(items.map((p) => p.category).filter(Boolean)));
  }, [allRes]);

  const projects = data?.data || [];
  const pagination = data?.meta?.pagination;
  const sectionConfig = (siteData?.sections || []).find((s) => s.sectionKey === 'projects');

  useSEO({
    pageKey: 'projects',
    fallbackTitle: siteData?.company?.companyName
      ? `Projects | ${siteData.company.companyName}`
      : 'Projects',
  });

  return (
    <PageTransition>
      <PageHero
        eyebrow={sectionConfig?.subtitle || 'Projects'}
        title={sectionConfig?.heading || 'Selected Work'}
        description={sectionConfig?.description || ''}
      />

      <div className="bg-white py-16 md:py-24">
        <div className="section-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <ProjectFilters
              categories={categories}
              selected={category}
              onSelect={(val) => {
                setCategory(val);
                setPage(1);
              }}
            />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search projects..."
              className="studio-input md:w-72"
            />
          </div>

          {loading ? (
            <Loader />
          ) : error ? (
            <ErrorState message={error} onRetry={refetch} />
          ) : projects.length === 0 ? (
            <EmptyState
              title="No published projects yet"
              description="Projects created as drafts remain hidden until published in the Admin Dashboard."
            />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, idx) => (
                  <ProjectCard key={project._id} project={project} index={idx} />
                ))}
              </div>
              <Pagination pagination={pagination} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default Projects;
