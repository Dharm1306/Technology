import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';
import { PLATFORM_TYPES } from '../../utils/constants';

const Platforms = () => (
  <ResourceManager
    resource="platforms"
    title="Freelancing Platforms"
    description="Add verified Fiverr, Upwork, Guru, Freelancer, LinkedIn, GitHub, or WhatsApp Business profile links."
    columns={[
      { key: 'name', label: 'Platform' },
      { key: 'platformType', label: 'Type' },
      { key: 'clickCount', label: 'Clicks' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'isActive', label: 'Status', render: (r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} /> },
    ]}
    fields={[
      { name: 'name', label: 'Platform Name', required: true },
      { name: 'platformType', label: 'Platform Type', type: 'select', options: PLATFORM_TYPES, required: true },
      { name: 'profileUrl', label: 'Verified Profile URL', required: true, fullWidth: true },
      { name: 'buttonText', label: 'Button Text', placeholder: 'e.g. Hire Me on Upwork' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'description', label: 'Description', type: 'textarea', fullWidth: true },
      { name: 'logo', label: 'Platform Logo', type: 'asset', folder: 'platforms' },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default Platforms;
