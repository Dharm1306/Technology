import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';

const Team = () => (
  <ResourceManager
    resource="team"
    title="Team Members"
    description="Manage team profiles displayed on the About page."
    columns={[
      { key: 'name', label: 'Name' },
      { key: 'designation', label: 'Designation' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'isActive', label: 'Status', render: (r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} /> },
    ]}
    fields={[
      { name: 'name', label: 'Full Name', required: true },
      { name: 'designation', label: 'Designation', required: true },
      { name: 'biography', label: 'Biography', type: 'textarea', fullWidth: true },
      { name: 'skills', label: 'Skills', type: 'array' },
      { name: 'socialLinks', label: 'Social Links', type: 'json', defaultValue: [] },
      { name: 'profileImage', label: 'Profile Image', type: 'asset', folder: 'team' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default Team;
