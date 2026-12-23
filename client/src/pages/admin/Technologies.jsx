import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';
import { TECH_CATEGORIES } from '../../utils/constants';

const Technologies = () => (
  <ResourceManager
    resource="technologies"
    title="Technologies"
    description="Add, edit, delete, and reorder your technology stack."
    columns={[
      { key: 'name', label: 'Name' },
      { key: 'category', label: 'Category' },
      { key: 'experience', label: 'Experience' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'isActive', label: 'Status', render: (r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} /> },
    ]}
    fields={[
      { name: 'name', label: 'Technology Name', required: true },
      { name: 'category', label: 'Category', type: 'select', options: TECH_CATEGORIES, required: true },
      { name: 'experience', label: 'Experience', placeholder: 'e.g. 4+ years' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'description', label: 'Description', type: 'textarea', fullWidth: true },
      { name: 'logo', label: 'Technology Logo', type: 'asset', folder: 'technologies' },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default Technologies;
