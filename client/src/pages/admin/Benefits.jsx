import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';

const Benefits = () => (
  <ResourceManager
    resource="benefits"
    title="Why Choose Us Benefits"
    description="Manage key differentiators and agency advantages."
    columns={[
      { key: 'title', label: 'Title' },
      { key: 'icon', label: 'Icon' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'isActive', label: 'Status', render: (r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} /> },
    ]}
    fields={[
      { name: 'title', label: 'Benefit Title', required: true },
      { name: 'icon', label: 'Lucide Icon Name' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'description', label: 'Description', type: 'textarea', fullWidth: true },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default Benefits;
