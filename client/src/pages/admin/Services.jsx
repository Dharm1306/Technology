import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';
import { formatCurrency } from '../../utils/formatCurrency';

const Services = () => (
  <ResourceManager
    resource="services"
    title="Services"
    description="Manage agency services, features, technologies, pricing, delivery times, and SEO metadata."
    columns={[
      { key: 'name', label: 'Service' },
      { key: 'startingPrice', label: 'Starting Price', render: (r) => formatCurrency(r.startingPrice, r.currency) },
      { key: 'deliveryTime', label: 'Delivery' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'isActive', label: 'Status', render: (r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} /> },
    ]}
    fields={[
      { name: 'name', label: 'Service Title', required: true },
      { name: 'slug', label: 'Slug (auto if blank)' },
      { name: 'icon', label: 'Lucide Icon Name', placeholder: 'Globe, Smartphone, Server...' },
      { name: 'deliveryTime', label: 'Estimated Delivery Time' },
      { name: 'startingPrice', label: 'Starting Price', type: 'number', min: 0 },
      { name: 'currency', label: 'Currency', defaultValue: 'USD' },
      { name: 'shortDescription', label: 'Short Description', type: 'textarea', fullWidth: true },
      { name: 'description', label: 'Full Description', type: 'textarea', rows: 5, required: true, fullWidth: true },
      { name: 'thumbnail', label: 'Thumbnail', type: 'asset', folder: 'services' },
      { name: 'features', label: 'Features', type: 'array' },
      { name: 'technologies', label: 'Technologies', type: 'array' },
      { name: 'seo.metaTitle', label: 'SEO Meta Title' },
      { name: 'seo.metaDescription', label: 'SEO Meta Description' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default Services;
