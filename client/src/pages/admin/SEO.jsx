import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';

const SEO = () => (
  <ResourceManager
    resource="seo"
    title="SEO Settings"
    description="Manage meta titles, descriptions, keywords, Open Graph images, and canonical URLs per page."
    columns={[
      { key: 'pageKey', label: 'Page Key' },
      { key: 'metaTitle', label: 'Meta Title' },
      { key: 'robots', label: 'Robots' },
      { key: 'isActive', label: 'Status', render: (r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} /> },
    ]}
    fields={[
      { name: 'pageKey', label: 'Page Key (e.g. home, about, projects)', required: true },
      { name: 'robots', label: 'Robots Directive', defaultValue: 'index, follow' },
      { name: 'metaTitle', label: 'Meta Title', required: true, fullWidth: true },
      { name: 'metaDescription', label: 'Meta Description', type: 'textarea', required: true, fullWidth: true },
      { name: 'keywords', label: 'Keywords', type: 'array' },
      { name: 'canonicalUrl', label: 'Canonical URL' },
      { name: 'ogImage', label: 'Open Graph Image', type: 'asset', folder: 'seo' },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default SEO;
