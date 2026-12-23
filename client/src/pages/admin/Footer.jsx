import React from 'react';
import SingletonManager from '../../components/admin/SingletonManager';

const Footer = () => (
  <SingletonManager
    resource="footer"
    title="Footer"
    description="Manage footer CTA heading, wordmark, links, copyright, and section toggles."
    fields={[
      { name: 'heading', label: 'Footer Heading', fullWidth: true },
      { name: 'subHeading', label: 'Sub Heading', fullWidth: true },
      { name: 'ctaButton.label', label: 'CTA Button Label' },
      { name: 'ctaButton.url', label: 'CTA Button URL' },
      { name: 'description', label: 'Company Description', type: 'textarea', fullWidth: true },
      { name: 'giantWordmark', label: 'Oversized Decorative Wordmark' },
      { name: 'copyrightText', label: 'Copyright Text' },
      { name: 'navigationLinks', label: 'Navigation Links', type: 'json', defaultValue: [] },
      { name: 'legalLinks', label: 'Legal Links', type: 'json', defaultValue: [] },
      { name: 'showServices', label: 'Show Services Column', type: 'boolean', defaultValue: true },
      { name: 'showPlatforms', label: 'Show Platforms', type: 'boolean', defaultValue: true },
      { name: 'showSocialLinks', label: 'Show Social Links', type: 'boolean', defaultValue: true },
      { name: 'showContactInfo', label: 'Show Contact Info', type: 'boolean', defaultValue: true },
    ]}
  />
);

export default Footer;
