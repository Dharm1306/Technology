const mongoose = require('mongoose');

const websiteSettingsSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'default',
      unique: true,
    },
    siteTitle: {
      type: String,
      default: '',
      trim: true,
    },
    notifications: {
      notifyAdminOnInquiry: { type: Boolean, default: true },
      sendClientConfirmation: { type: Boolean, default: true },
      adminEmails: { type: [String], default: [] },
    },
    maintenanceMode: {
      enabled: { type: Boolean, default: false },
      message: {
        type: String,
        default:
          'Our website is currently undergoing scheduled maintenance. We will be back shortly.',
      },
      allowedIPs: { type: [String], default: [] },
    },
    defaultLanguage: {
      type: String,
      default: 'en',
      trim: true,
    },
    timezone: {
      type: String,
      default: 'Asia/Kolkata',
      trim: true,
    },
    currency: {
      type: String,
      default: 'USD',
      uppercase: true,
      trim: true,
    },
    theme: {
      primaryBg: { type: String, default: '#deeffb', trim: true },
      secondaryBg: { type: String, default: '#c2e3fa', trim: true },
      cardBg: { type: String, default: 'rgba(255, 255, 255, 0.72)', trim: true },
      primaryText: { type: String, default: '#1b3559', trim: true },
      secondaryText: { type: String, default: '#47688d', trim: true },
      primaryAccent: { type: String, default: '#5ba8ff', trim: true },
      secondaryAccent: { type: String, default: '#1f527f', trim: true },
      borderColor: { type: String, default: 'rgba(27, 53, 89, 0.16)', trim: true },
      headingFont: { type: String, default: 'Space Grotesk', trim: true },
      bodyFont: { type: String, default: 'Manrope', trim: true },
      accentFont: { type: String, default: 'Inter', trim: true },
    },
    preloaderEnabled: {
      type: Boolean,
      default: true,
    },
    customCursorEnabled: {
      type: Boolean,
      default: true,
    },
    socialLinks: [
      {
        platform: { type: String, required: true, trim: true },
        url: { type: String, required: true, trim: true },
        isActive: { type: Boolean, default: true },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('WebsiteSettings', websiteSettingsSchema);
