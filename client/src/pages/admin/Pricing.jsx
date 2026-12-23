import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';
import { formatCurrency } from '../../utils/formatCurrency';

const Pricing = () => (
  <ResourceManager
    resource="pricing"
    title="Pricing Packages"
    description="Manage development packages, features, delivery timelines, and popular highlight badges."
    columns={[
      { key: 'packageName', label: 'Package' },
      { key: 'service', label: 'Service' },
      { key: 'price', label: 'Price', render: (r) => formatCurrency(r.price, r.currency) },
      { key: 'deliveryTime', label: 'Delivery' },
      { key: 'isPopular', label: 'Popular', render: (r) => (r.isPopular ? 'Yes' : 'No') },
      { key: 'isActive', label: 'Status', render: (r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} /> },
    ]}
    fields={[
      { name: 'packageName', label: 'Package Name', required: true },
      { name: 'service', label: 'Linked Service Name' },
      { name: 'price', label: 'Starting Price', type: 'number', min: 0, required: true },
      { name: 'currency', label: 'Currency', defaultValue: 'USD' },
      { name: 'deliveryTime', label: 'Delivery Time', required: true },
      { name: 'revisions', label: 'Revision Count', defaultValue: 'Unlimited' },
      { name: 'description', label: 'Description', type: 'textarea', fullWidth: true },
      { name: 'features', label: 'Included Features', type: 'array' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'isPopular', label: 'Mark as Popular', type: 'boolean' },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default Pricing;
