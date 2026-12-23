import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';

const Statistics = () => (
  <ResourceManager
    resource="statistics"
    title="Statistics"
    description="Add real, verified statistics displayed with animated counters."
    columns={[
      { key: 'label', label: 'Label' },
      { key: 'value', label: 'Value', render: (r) => `${r.prefix || ''}${r.value}${r.suffix || ''}` },
      { key: 'displayOrder', label: 'Order' },
      { key: 'isActive', label: 'Status', render: (r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} /> },
    ]}
    fields={[
      { name: 'label', label: 'Label', required: true },
      { name: 'value', label: 'Numeric Value', type: 'number', required: true, min: 0 },
      { name: 'prefix', label: 'Prefix' },
      { name: 'suffix', label: 'Suffix (e.g. +, %)' },
      { name: 'icon', label: 'Lucide Icon Name' },
      { name: 'description', label: 'Short Description' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default Statistics;
