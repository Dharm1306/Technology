import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';

const Testimonials = () => (
  <ResourceManager
    resource="testimonials"
    title="Testimonials"
    description="Review and approve genuine client testimonials. Only approved & active testimonials appear publicly."
    columns={[
      { key: 'clientName', label: 'Client' },
      { key: 'companyName', label: 'Company' },
      { key: 'rating', label: 'Rating', render: (r) => `${r.rating}/5` },
      { key: 'approvalStatus', label: 'Approval', render: (r) => <StatusBadge status={r.approvalStatus} /> },
      { key: 'isActive', label: 'Active', render: (r) => <StatusBadge status={r.isActive !== false ? 'active' : 'inactive'} /> },
    ]}
    fields={[
      { name: 'clientName', label: 'Client Name', required: true },
      { name: 'companyName', label: 'Company Name' },
      { name: 'designation', label: 'Designation' },
      { name: 'projectName', label: 'Project Name' },
      { name: 'rating', label: 'Rating (1-5)', type: 'number', min: 1, max: 5, defaultValue: 5 },
      { name: 'approvalStatus', label: 'Approval Status', type: 'select', options: ['pending', 'approved', 'rejected'], defaultValue: 'pending' },
      { name: 'review', label: 'Review', type: 'textarea', required: true, fullWidth: true },
      { name: 'clientImage', label: 'Client Image', type: 'asset', folder: 'testimonials' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'isFeatured', label: 'Featured', type: 'boolean' },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default Testimonials;
