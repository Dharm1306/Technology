const mongoose = require('mongoose');

const footerLinkSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    isExternal: { type: Boolean, default: false },
  },
  { _id: false }
);

const footerSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'default',
      unique: true,
    },
    heading: {
      type: String,
      default: '',
      trim: true,
      maxlength: 200,
    },
    subHeading: {
      type: String,
      default: '',
      trim: true,
      maxlength: 400,
    },
    ctaButton: {
      label: { type: String, default: '' },
      url: { type: String, default: '' },
    },
    description: {
      type: String,
      default: '',
      maxlength: 800,
    },
    giantWordmark: {
      type: String,
      default: '',
      trim: true,
      maxlength: 30,
    },
    copyrightText: {
      type: String,
      default: '',
      trim: true,
      maxlength: 200,
    },
    navigationLinks: {
      type: [footerLinkSchema],
      default: [],
    },
    legalLinks: {
      type: [footerLinkSchema],
      default: [],
    },
    showServices: {
      type: Boolean,
      default: true,
    },
    showPlatforms: {
      type: Boolean,
      default: true,
    },
    showSocialLinks: {
      type: Boolean,
      default: true,
    },
    showContactInfo: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Footer', footerSchema);
