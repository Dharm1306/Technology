import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const ListBlock = ({ title, items = [] }) => {
  if (!items.length) return null;
  return (
    <div className="aww-card rounded-2xl p-6 space-y-4">
      <h3 className="font-heading text-xl font-bold text-[#09090B]">{title}</h3>
      <ul className="space-y-2.5">
        {items.map((item, idx) => (
          <li key={`${item}-${idx}`} className="flex items-start gap-2.5 text-sm text-[#52525B]">
            <CheckCircle2 className="w-4 h-4 text-[#09090B] shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const ProjectCaseStudy = ({ project }) => (
  <div className="space-y-6">
    {project.problemStatement || project.clientRequirements ? (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {project.problemStatement ? (
          <div className="aww-card rounded-2xl p-7 space-y-2.5">
            <span className="font-accent text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
              Context
            </span>
            <h3 className="font-heading text-xl font-bold text-[#09090B]">Problem Statement</h3>
            <p className="text-sm text-[#52525B] leading-relaxed whitespace-pre-line">
              {project.problemStatement}
            </p>
          </div>
        ) : null}
        {project.clientRequirements ? (
          <div className="aww-card rounded-2xl p-7 space-y-2.5">
            <span className="font-accent text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
              Scope
            </span>
            <h3 className="font-heading text-xl font-bold text-[#09090B]">Client Requirements</h3>
            <p className="text-sm text-[#52525B] leading-relaxed whitespace-pre-line">
              {project.clientRequirements}
            </p>
          </div>
        ) : null}
      </div>
    ) : null}

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <ListBlock title="Key Features" items={project.features} />
      <ListBlock title="Challenges" items={project.challenges} />
      <ListBlock title="Solutions" items={project.solutions} />
    </div>

    {project.developmentProcess || project.projectResults ? (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {project.developmentProcess ? (
          <div className="aww-card rounded-2xl p-7 space-y-2.5">
            <h3 className="font-heading text-xl font-bold text-[#09090B]">Development Process</h3>
            <p className="text-sm text-[#52525B] leading-relaxed whitespace-pre-line">
              {project.developmentProcess}
            </p>
          </div>
        ) : null}
        {project.projectResults ? (
          <div className="aww-beam rounded-2xl">
            <div className="aww-beam-inner rounded-[15px] p-7 space-y-2.5 h-full">
              <span className="font-accent text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                Outcome
              </span>
              <h3 className="font-heading text-xl font-bold text-[#09090B]">Project Results</h3>
              <p className="text-sm text-[#3F3F46] leading-relaxed whitespace-pre-line">
                {project.projectResults}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    ) : null}
  </div>
);

export default ProjectCaseStudy;
