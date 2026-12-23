import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';

const SocialLinks = () => (
  <ResourceManager
    resource="social-links"
    title="Social Links"
    description="Manage social profile links shown in navigation, contact, and footer."
    columns={[
      { key: 'platform', label: 'Platform' },
      { key: 'url', label: 'URL' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'isActive', label: 'Status', render: (r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} /> },
    ]}
    fields={[
      { name: 'platform', label: 'Platform Name', required: true },
      { name: 'url', label: 'Profile URL', required: true },
      { name: 'icon', label: 'Icon Name' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default SocialLinks;
