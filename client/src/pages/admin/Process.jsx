import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';

const Process = () => (
  <ResourceManager
    resource="process"
    title="Development Process"
    description="Manage the animated workflow timeline shown on the website."
    columns={[
      { key: 'stepNumber', label: 'Step' },
      { key: 'title', label: 'Title' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'isActive', label: 'Status', render: (r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} /> },
    ]}
    fields={[
      { name: 'stepNumber', label: 'Step Number (e.g. 01)', required: true },
      { name: 'title', label: 'Title', required: true },
      { name: 'icon', label: 'Lucide Icon Name' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'description', label: 'Description', type: 'textarea', required: true, fullWidth: true },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default Process;
