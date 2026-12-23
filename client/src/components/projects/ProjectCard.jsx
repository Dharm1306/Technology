import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import ImageReveal from '../animations/ImageReveal';
import SpotlightTiltCard from '../animations/SpotlightTiltCard';
import { sanitizeHref } from '../../utils/validateUrl';

const ProjectCard = ({ project, index = 0, featuredLayout = false }) => {
  const numberLabel = String(index + 1).padStart(2, '0');
  const reversed = featuredLayout && index % 2 === 1;

  if (featuredLayout) {
    return (
      <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl border border-[#E2E8F0] bg-white p-5 sm:p-7 lg:p-9 hover:border-[#A5B4FC] transition-all duration-300 shadow-[0_8px_30px_rgba(79,70,229,0.04)]">
        <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <Link to={`/projects/${project.slug}`} className="block overflow-hidden rounded-2xl border border-[#E2E8F0]">
            {project.thumbnail?.url ? (
              <ImageReveal
                src={project.thumbnail.url}
                alt={project.thumbnail.altText || project.title}
                className="aspect-[16/10] bg-[#F8FAFC]"
                imgClassName="group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            ) : (
              <div className="aspect-[16/10] bg-white aww-grid flex items-center justify-center relative overflow-hidden">
                <span className="font-heading text-7xl font-bold text-gradient-brand opacity-30">{numberLabel}</span>
              </div>
            )}
          </Link>
        </div>

        <div className={`lg:col-span-5 space-y-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="flex flex-wrap items-center gap-3 font-accent text-[11px] uppercase tracking-[0.14em] text-[#475569]">
            <span className="text-[#4F46E5] font-semibold">{numberLabel}</span>
            <span>{project.category}</span>
            {project.projectType ? (
              <span className="px-2.5 py-0.5 rounded-full border border-[#C7D2FE] bg-[#EEF2FF] text-[10px] text-[#4338CA]">
                {project.projectType}
              </span>
            ) : null}
          </div>

          <Link to={`/projects/${project.slug}`} className="block">
            <h3 className="font-heading text-3xl md:text-4xl font-bold leading-[1.08] text-[#0F172A] group-hover:text-[#4F46E5] transition-colors">
              {project.title}
            </h3>
          </Link>

          <p className="text-sm md:text-base leading-relaxed text-[#475569]">
            {project.shortDescription || project.description?.slice(0, 180)}
          </p>

          {project.technologies?.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {project.technologies.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full font-accent text-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]"
                >
                  {tech}
                </span>
              ))}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-brand hover:brightness-110 text-white font-semibold text-sm px-6 py-2.5 shadow-[0_6px_20px_rgba(79,70,229,0.25)] transition-all"
            >
              View Case Study <ArrowUpRight className="w-4 h-4" />
            </Link>
            {project.liveDemoUrl ? (
              <a
                href={sanitizeHref(project.liveDemoUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] px-4 py-2 text-xs font-medium text-[#0F172A] hover:border-[#4F46E5] hover:text-[#4F46E5] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Live Website
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={sanitizeHref(project.githubUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] px-4 py-2 text-xs font-medium text-[#0F172A] hover:border-[#4F46E5] hover:text-[#4F46E5] transition-colors"
              >
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
            ) : null}
          </div>
        </div>
      </article>
    );
  }

  return (
    <Link to={`/projects/${project.slug}`} className="block h-full group">
      <SpotlightTiltCard className="overflow-hidden flex flex-col h-full">
        <div className="aspect-[16/10] bg-[#F8FAFC] overflow-hidden border-b border-[#E2E8F0]">
          {project.thumbnail?.url ? (
            <ImageReveal
              src={project.thumbnail.url}
              alt={project.thumbnail.altText || project.title}
              className="w-full h-full"
              imgClassName="group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          ) : (
            <div className="w-full h-full bg-white aww-grid flex items-center justify-center">
              <span className="font-heading text-5xl font-bold text-gradient-brand opacity-30">{numberLabel}</span>
            </div>
          )}
        </div>
        <div className="p-6 flex flex-col flex-1 justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between font-accent text-[10px] uppercase tracking-[0.14em] text-[#4F46E5]">
              <span>{project.category}</span>
              <span className="text-[#64748B]">{project.projectType}</span>
            </div>
            <h3 className="font-heading text-xl font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-[#475569] line-clamp-2 leading-relaxed">
              {project.shortDescription || project.description?.slice(0, 120)}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase font-accent tracking-wider text-[#4F46E5]">
            View Case Study <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </SpotlightTiltCard>
    </Link>
  );
};

export default ProjectCard;
