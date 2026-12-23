import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';

const Blogs = () => (
  <ResourceManager
    resource="blogs"
    title="Blog Articles"
    description="Write, draft, publish, and manage SEO metadata for technology articles."
    columns={[
      { key: 'title', label: 'Title' },
      { key: 'category', label: 'Category' },
      { key: 'views', label: 'Views' },
      { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    ]}
    fields={[
      { name: 'title', label: 'Title', required: true, fullWidth: true },
      { name: 'slug', label: 'Slug (auto if blank)' },
      {
        name: 'category',
        label: 'Category',
        type: 'select',
        options: [
          'Web Development',
          'Mobile Development',
          'Backend Development',
          'Artificial Intelligence',
          'Technology News',
          'Development Tutorials',
        ],
        required: true,
      },
      { name: 'author.name', label: 'Author Name', required: true },
      { name: 'author.designation', label: 'Author Designation' },
      { name: 'readingTime', label: 'Reading Time (e.g. 5 min read)' },
      { name: 'status', label: 'Status', type: 'select', options: ['draft', 'published'], defaultValue: 'draft' },
      { name: 'excerpt', label: 'Excerpt', type: 'textarea', fullWidth: true },
      { name: 'content', label: 'Article Content', type: 'textarea', rows: 8, required: true, fullWidth: true },
      { name: 'thumbnail', label: 'Cover Image', type: 'asset', folder: 'blogs' },
      { name: 'tags', label: 'Tags', type: 'array' },
      { name: 'seo.metaTitle', label: 'SEO Meta Title' },
      { name: 'seo.metaDescription', label: 'SEO Meta Description' },
    ]}
  />
);

export default Blogs;
