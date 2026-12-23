import React from 'react';
import SingletonManager from '../../components/admin/SingletonManager';

const Company = () => (
  <SingletonManager
    resource="company"
    title="Company Information"
    description="Manage brand identity, logo, favicon, founder info, contact details, and mission/vision."
    fields={[
      { name: 'companyName', label: 'Company Name', required: true, fullWidth: true },
      { name: 'tagline', label: 'Tagline', fullWidth: true },
      { name: 'logo', label: 'Company Logo', type: 'asset', folder: 'branding' },
      { name: 'favicon', label: 'Favicon', type: 'asset', folder: 'branding' },
      { name: 'aboutCompany', label: 'About Company', type: 'textarea', fullWidth: true },
      { name: 'mission', label: 'Mission', type: 'textarea' },
      { name: 'vision', label: 'Vision', type: 'textarea' },
      { name: 'contact.email', label: 'Contact Email', type: 'email' },
      { name: 'contact.supportEmail', label: 'Support Email', type: 'email' },
      { name: 'contact.phone', label: 'Phone' },
      { name: 'contact.whatsapp', label: 'WhatsApp Number' },
      { name: 'contact.address', label: 'Address', fullWidth: true },
      { name: 'contact.city', label: 'City' },
      { name: 'contact.country', label: 'Country' },
      { name: 'contact.workingHours', label: 'Working Hours' },
      { name: 'contact.websiteUrl', label: 'Website URL' },
      { name: 'founder.name', label: 'Founder Name' },
      { name: 'founder.title', label: 'Founder Title' },
      { name: 'founder.bio', label: 'Founder Bio', type: 'textarea', fullWidth: true },
      { name: 'founder.quote', label: 'Founder Quote', fullWidth: true },
      { name: 'founder.image', label: 'Founder Image', type: 'asset', folder: 'team' },
    ]}
  />
);

export default Company;
