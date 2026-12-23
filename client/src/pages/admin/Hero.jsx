import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import StatusBadge from '../../components/admin/StatusBadge';

const Hero = () => (
  <ResourceManager
    resource="hero"
    title="Hero Section"
    description="Manage hero heading, highlighted words, rotating text, CTAs, background media, and availability."
    columns={[
      { key: 'mainHeading', label: 'Main Heading' },
      { key: 'animationPreset', label: 'Preset' },
      { key: 'displayOrder', label: 'Order' },
      {
        key: 'isActive',
        label: 'Status',
        render: (r) => <StatusBadge status={r.isActive ? 'active' : 'inactive'} />,
      },
    ]}
    fields={[
      { name: 'mainHeading', label: 'Main Heading', required: true, fullWidth: true },
      { name: 'description', label: 'Description', type: 'textarea', fullWidth: true },
      { name: 'subHeading', label: 'Sub Heading', fullWidth: true },
      { name: 'highlightedWords', label: 'Highlighted Words', type: 'array' },
      { name: 'animatedTexts', label: 'Animated Rotating Words', type: 'array' },
      { name: 'ctaButtons', label: 'CTA Buttons', type: 'json', defaultValue: [{ label: 'Explore Our Work', url: '/projects', variant: 'primary' }] },
      { name: 'backgroundImages', label: 'Background Images', type: 'assetList', folder: 'hero' },
      { name: 'backgroundVideos', label: 'Background Videos', type: 'json', defaultValue: [] },
      { name: 'threeDAssetUrl', label: 'Custom 3D Asset URL (.glb/.gltf)' },
      { name: 'availabilityText', label: 'Availability Text' },
      { name: 'animationPreset', label: 'Animation Preset', type: 'select', options: ['cinematic', 'minimal', 'bold', 'none'], defaultValue: 'cinematic' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
      { name: 'availabilityStatus', label: 'Show Availability Badge', type: 'boolean', defaultValue: true },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default Hero;
