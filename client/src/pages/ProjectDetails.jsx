import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, ExternalLink, Github } from 'lucide-react';
import PageTransition from '../components/animations/PageTransition';
import PageHero from '../components/common/PageHero';
import ProjectGallery from '../components/projects/ProjectGallery';
import ProjectCaseStudy from '../components/projects/ProjectCaseStudy';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import { useFetch } from '../hooks/useFetch';
import { fetchProjectBySlug } from '../services/projectService';
import { useSEO } from '../hooks/useSEO';
import { formatDate } from '../utils/formatDate';
import { sanitizeHref } from '../utils/validateUrl';

const ProjectDetails = () => {
  const { slug } = useParams();
  const { data: project, loading, error, refetch } = useFetch(
    () => fetchProjectBySlug(slug),
    [slug]
  );

  useSEO({
    override: project?.seo?.metaTitle ? project.seo : null,
    fallbackTitle: project?.title || 'Project Details',
  });

  return (
    <PageTransition>
      <PageHero
        eyebrow={project?.category || 'Case Study'}
        title={project?.title || 'Project Details'}
        description={project?.shortDescription || ''}
        compact
      >
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#52525B]">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-accent uppercase tracking-[0.12em] text-[#09090B] hover:opacity-70 transition-opacity"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Projects
          </Link>
          {project?.projectType ? (
            <span className="px-3 py-1 rounded-full border border-[#E4E4E7] bg-white font-accent text-[10px] uppercase tracking-[0.12em] text-[#09090B]">
              {project.projectType}
            </span>
          ) : null}
          {project?.developmentDuration ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#09090B]" /> {project.developmentDuration}
            </span>
          ) : null}
          {project?.completionDate ? (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#09090B]" />{' '}
              {formatDate(project.completionDate)}
            </span>
          ) : null}
        </div>
      </PageHero>

      <div className="bg-white py-20 md:py-28">
        <div className="section-container">
          {loading ? (
            <Loader />
          ) : error || !project ? (
            <ErrorState
              message={error || 'Project not found or not yet published.'}
              onRetry={refetch}
            />
          ) : (
            <div className="space-y-12">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
                <p className="text-[#3F3F46] text-base md:text-lg leading-relaxed whitespace-pre-line max-w-3xl">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 shrink-0">
                  {project.liveDemoUrl ? (
                    <Button
                      href={sanitizeHref(project.liveDemoUrl)}
                      variant="primary"
                      openInNewTab
                    >
                      Live Website <ExternalLink className="w-4 h-4" />
                    </Button>
                  ) : null}
                  {project.githubUrl ? (
                    <Button
                      href={sanitizeHref(project.githubUrl)}
                      variant="outline"
                      openInNewTab
                    >
                      Source Code <Github className="w-4 h-4" />
                    </Button>
                  ) : null}
                </div>
              </div>

              {project.thumbnail?.url ? (
                <img
                  src={project.thumbnail.url}
                  alt={project.thumbnail.altText || project.title}
                  className="w-full rounded-3xl border border-[#E4E4E7] max-h-[640px] object-cover"
                />
              ) : null}

              {project.videoUrl ? (
                <div className="rounded-3xl border border-[#E4E4E7] overflow-hidden bg-[#FAFAFA]">
                  <video
                    src={sanitizeHref(project.videoUrl)}
                    controls
                    className="w-full max-h-[560px]"
                  />
                </div>
              ) : null}

              {project.technologies?.length > 0 ? (
                <div className="space-y-3">
                  <h2 className="font-heading text-xl font-bold text-[#09090B]">
                    Technologies Used
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3.5 py-1.5 rounded-full border border-[#E4E4E7] bg-white font-accent text-xs text-[#09090B]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              <ProjectCaseStudy project={project} />
              <ProjectGallery screenshots={project.screenshots || []} />
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default ProjectDetails;
