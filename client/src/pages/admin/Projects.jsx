import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';

const Projects = () => (
  <ResourceManager
    resource="projects"
    title="Projects"
    description="Create, edit, preview, publish, feature, and reorder portfolio case studies. Drafts never appear publicly."
    columns={[
      { key: 'title', label: 'Title' },
      { key: 'category', label: 'Category' },
      { key: 'projectType', label: 'Type' },
      { key: 'views', label: 'Views' },
      { key: 'isFeatured', label: 'Featured', render: (r) => (r.isFeatured ? 'Yes' : 'No') },
      { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    ]}
    fields={[
      { name: 'title', label: 'Project Title', required: true },
      { name: 'slug', label: 'Slug (auto if blank)' },
      { name: 'category', label: 'Category', required: true },
      { name: 'projectType', label: 'Project Type', type: 'select', options: ['client', 'personal'], defaultValue: 'client' },
      { name: 'status', label: 'Status', type: 'select', options: ['draft', 'published'], defaultValue: 'draft' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'shortDescription', label: 'Short Description', type: 'textarea', fullWidth: true },
      { name: 'description', label: 'Full Description', type: 'textarea', rows: 5, required: true, fullWidth: true },
      { name: 'thumbnail', label: 'Thumbnail Image', type: 'asset', folder: 'projects' },
      { name: 'screenshots', label: 'Multiple Screenshots', type: 'assetList', folder: 'projects' },
      { name: 'videoUrl', label: 'Demo Video URL' },
      { name: 'liveDemoUrl', label: 'Live Website URL' },
      { name: 'githubUrl', label: 'GitHub URL' },
      { name: 'clientName', label: 'Client Name' },
      { name: 'developmentDuration', label: 'Development Duration' },
      { name: 'completionDate', label: 'Completion Date', type: 'date' },
      { name: 'technologies', label: 'Technologies Used', type: 'array' },
      { name: 'features', label: 'Features', type: 'array' },
      { name: 'challenges', label: 'Challenges', type: 'array' },
      { name: 'solutions', label: 'Solutions', type: 'array' },
      { name: 'problemStatement', label: 'Problem Statement', type: 'textarea', fullWidth: true },
      { name: 'clientRequirements', label: 'Client Requirements', type: 'textarea', fullWidth: true },
      { name: 'developmentProcess', label: 'Development Process', type: 'textarea', fullWidth: true },
      { name: 'projectResults', label: 'Project Results', type: 'textarea', fullWidth: true },
      { name: 'seo.metaTitle', label: 'SEO Meta Title' },
      { name: 'seo.metaDescription', label: 'SEO Meta Description' },
      { name: 'isFeatured', label: 'Featured on Homepage', type: 'boolean' },
    ]}
  />
);

export default Projects;
