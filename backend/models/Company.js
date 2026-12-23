const mongoose = require('mongoose');

const socialLinkSchema = new mongoose.Schema(
  {
    platform: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    icon: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
  },
  { _id: false }
);

const companySchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'default',
      unique: true,
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    logo: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
      altText: { type: String, default: '' },
    },
    favicon: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
    },
    tagline: {
      type: String,
      default: '',
      maxlength: 300,
    },
    aboutCompany: {
      type: String,
      default: '',
      maxlength: 5000,
    },
    mission: {
      type: String,
      default: '',
      maxlength: 2000,
    },
    vision: {
      type: String,
      default: '',
      maxlength: 2000,
    },
    founder: {
      name: { type: String, default: '' },
      title: { type: String, default: '' },
      bio: { type: String, default: '' },
      image: {
        url: { type: String, default: '' },
        publicId: { type: String, default: '' },
      },
      quote: { type: String, default: '' },
    },
    contact: {
      email: { type: String, default: '', trim: true, lowercase: true },
      supportEmail: { type: String, default: '', trim: true, lowercase: true },
      phone: { type: String, default: '', trim: true },
      whatsapp: { type: String, default: '', trim: true },
      address: { type: String, default: '', trim: true },
      city: { type: String, default: '', trim: true },
      country: { type: String, default: '', trim: true },
      workingHours: { type: String, default: '', trim: true },
      websiteUrl: { type: String, default: '', trim: true },
    },
    socialLinks: {
      type: [socialLinkSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Company', companySchema);
