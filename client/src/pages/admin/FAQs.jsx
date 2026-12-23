import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';

const FAQs = () => (
  <ResourceManager
    resource="faqs"
    title="FAQs"
    description="Manage frequently asked questions shown in the website accordion."
    columns={[
      { key: 'question', label: 'Question' },
      { key: 'category', label: 'Category' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'isActive', label: 'Status', render: (r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} /> },
    ]}
    fields={[
      { name: 'question', label: 'Question', required: true, fullWidth: true },
      { name: 'answer', label: 'Answer', type: 'textarea', rows: 4, required: true, fullWidth: true },
      { name: 'category', label: 'Category', defaultValue: 'General' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default FAQs;
