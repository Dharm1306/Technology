import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';
import { SECTION_KEYS } from '../../utils/constants';

const Sections = () => (
  <ResourceManager
    resource="sections"
    title="Homepage Sections"
    description="Enable, disable, reorder, and customize headings, CTAs, and animation presets for homepage sections."
    columns={[
      { key: 'sectionKey', label: 'Section' },
      { key: 'heading', label: 'Heading' },
      { key: 'animationPreset', label: 'Animation' },
      { key: 'displayOrder', label: 'Order' },
      {
        key: 'isVisible',
        label: 'Visible',
        render: (r) => <StatusBadge status={r.isVisible ? 'active' : 'inactive'} />,
      },
      { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    ]}
    fields={[
      { name: 'sectionKey', label: 'Section Identifier', type: 'select', options: SECTION_KEYS, required: true },
      { name: 'status', label: 'Publish Status', type: 'select', options: ['published', 'draft'], defaultValue: 'published' },
      { name: 'heading', label: 'Heading', fullWidth: true },
      { name: 'subtitle', label: 'Subtitle' },
      { name: 'animationPreset', label: 'Animation Preset', type: 'select', options: ['fade-up', 'reveal', 'slide', 'parallax', 'none'], defaultValue: 'fade-up' },
      { name: 'description', label: 'Description', type: 'textarea', fullWidth: true },
      { name: 'buttonText', label: 'Button Text' },
      { name: 'buttonUrl', label: 'Button URL' },
      { name: 'backgroundColor', label: 'Background Color Override' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'backgroundImage', label: 'Background Image', type: 'asset', folder: 'sections' },
      { name: 'isVisible', label: 'Visible on Homepage', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default Sections;
