import React from 'react';
import SingletonManager from '../../components/admin/SingletonManager';

const About = () => (
  <SingletonManager
    resource="about"
    title="About Section"
    description="Edit your company introduction, mission, vision, core values, founder details, and imagery."
    fields={[
      { name: 'heading', label: 'Heading', required: true, fullWidth: true },
      { name: 'subHeading', label: 'Sub Heading', fullWidth: true },
      { name: 'introduction', label: 'Introduction', type: 'textarea', fullWidth: true },
      { name: 'mission', label: 'Mission', type: 'textarea' },
      { name: 'vision', label: 'Vision', type: 'textarea' },
      { name: 'developmentApproach', label: 'Development Approach', type: 'textarea', fullWidth: true },
      { name: 'whyChooseUs', label: 'Why Choose Us', type: 'textarea', fullWidth: true },
      { name: 'coreValues', label: 'Core Values', type: 'json', defaultValue: [] },
      { name: 'founder.name', label: 'Founder Name' },
      { name: 'founder.title', label: 'Founder Title' },
      { name: 'founder.bio', label: 'Founder Bio', type: 'textarea', fullWidth: true },
      { name: 'founder.quote', label: 'Founder Quote', fullWidth: true },
      { name: 'founder.image', label: 'Founder Image', type: 'asset', folder: 'about' },
      { name: 'images', label: 'Section Images', type: 'assetList', folder: 'about' },
      { name: 'ctaButton.label', label: 'CTA Label' },
      { name: 'ctaButton.url', label: 'CTA URL' },
      { name: 'isActive', label: 'Active', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default About;
