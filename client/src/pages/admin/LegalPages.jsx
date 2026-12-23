import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';

const LegalPages = () => (
  <ResourceManager
    resource="legal"
    title="Legal Pages"
    description="Manage Privacy Policy, Terms & Conditions, Service Agreement, and Refund Policy documents."
    columns={[
      { key: 'title', label: 'Title' },
      { key: 'pageType', label: 'Type' },
      { key: 'version', label: 'Version' },
      { key: 'isPublished', label: 'Status', render: (r) => <StatusBadge status={r.isPublished ? 'published' : 'draft'} /> },
    ]}
    fields={[
      {
        name: 'pageType',
        label: 'Page Type',
        type: 'select',
        options: ['privacy-policy', 'terms-and-conditions', 'service-agreement', 'refund-policy', 'cookie-policy', 'other'],
        required: true,
      },
      { name: 'title', label: 'Title', required: true },
      { name: 'slug', label: 'Slug (auto if blank)' },
      { name: 'version', label: 'Version', defaultValue: '1.0' },
      { name: 'content', label: 'Policy Content', type: 'textarea', rows: 10, required: true, fullWidth: true },
      { name: 'isPublished', label: 'Published', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default LegalPages;
