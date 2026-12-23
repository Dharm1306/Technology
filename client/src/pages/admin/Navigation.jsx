import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';

const Navigation = () => (
  <ResourceManager
    resource="navigation"
    title="Navigation Menu"
    description="Control header and footer navigation links, CTA button, order, and visibility."
    columns={[
      { key: 'label', label: 'Label' },
      { key: 'url', label: 'URL' },
      { key: 'location', label: 'Location' },
      { key: 'displayOrder', label: 'Order' },
      {
        key: 'isVisible',
        label: 'Status',
        render: (r) => <StatusBadge status={r.isVisible ? 'active' : 'inactive'} />,
      },
    ]}
    fields={[
      { name: 'label', label: 'Label', required: true },
      { name: 'url', label: 'URL', required: true, placeholder: '/services' },
      { name: 'location', label: 'Location', type: 'select', options: ['header', 'footer', 'both'], defaultValue: 'header' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'isButton', label: 'Render as CTA Button', type: 'boolean' },
      { name: 'isExternal', label: 'External Link', type: 'boolean' },
      { name: 'isVisible', label: 'Visible on Website', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default Navigation;
