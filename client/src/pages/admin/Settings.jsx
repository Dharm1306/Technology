import React from 'react';
import SingletonManager from '../../components/admin/SingletonManager';

const Settings = () => (
  <SingletonManager
    resource="settings"
    title="Website Settings"
    description="Configure theme colors, typography, preloader, custom cursor, notifications, and maintenance mode."
    fields={[
      { name: 'siteTitle', label: 'Site Title', fullWidth: true },
      { name: 'defaultLanguage', label: 'Default Language', defaultValue: 'en' },
      { name: 'timezone', label: 'Timezone', defaultValue: 'Asia/Kolkata' },
      { name: 'currency', label: 'Default Currency', defaultValue: 'USD' },
      { name: 'preloaderEnabled', label: 'Enable Preloader Animation', type: 'boolean', defaultValue: true },
      { name: 'customCursorEnabled', label: 'Enable Custom Desktop Cursor', type: 'boolean', defaultValue: true },
      { name: 'theme.primaryBg', label: 'Theme Primary Background' },
      { name: 'theme.secondaryBg', label: 'Theme Secondary Background' },
      { name: 'theme.cardBg', label: 'Theme Card Background' },
      { name: 'theme.primaryText', label: 'Theme Primary Text' },
      { name: 'theme.secondaryText', label: 'Theme Secondary Text' },
      { name: 'theme.primaryAccent', label: 'Theme Primary Accent' },
      { name: 'theme.secondaryAccent', label: 'Theme Secondary Accent' },
      { name: 'theme.borderColor', label: 'Theme Border Color' },
      { name: 'theme.headingFont', label: 'Heading Font' },
      { name: 'theme.bodyFont', label: 'Body Font' },
      { name: 'notifications.notifyAdminOnInquiry', label: 'Email Admin on New Inquiry', type: 'boolean', defaultValue: true },
      { name: 'notifications.sendClientConfirmation', label: 'Send Client Confirmation Email', type: 'boolean', defaultValue: true },
      { name: 'notifications.adminEmails', label: 'Additional Admin Notification Emails', type: 'array' },
      { name: 'maintenanceMode.enabled', label: 'Enable Maintenance Mode', type: 'boolean' },
      { name: 'maintenanceMode.message', label: 'Maintenance Message', type: 'textarea', fullWidth: true },
      { name: 'maintenanceMode.allowedIPs', label: 'Allowed IPs During Maintenance', type: 'array' },
    ]}
  />
);

export default Settings;
