const mongoose = require('mongoose');
const { PUBLISH_STATUSES } = require('../config/constants');

const homepageSectionSchema = new mongoose.Schema(
  {
    sectionKey: {
      type: String,
      required: [true, 'Section key is required'],
      unique: true,
      trim: true,
      lowercase: true,
      enum: [
        'hero',
        'about',
        'statistics',
        'services',
        'projects',
        'technologies',
        'process',
        'benefits',
        'platforms',
        'testimonials',
        'blog',
        'pricing',
        'faqs',
        'contact_cta',
      ],
    },
    heading: {
      type: String,
      default: '',
      trim: true,
      maxlength: 250,
    },
    subtitle: {
      type: String,
      default: '',
      trim: true,
      maxlength: 300,
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxlength: 1000,
    },
    backgroundImage: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
      altText: { type: String, default: '' },
    },
    backgroundColor: {
      type: String,
      default: '',
      trim: true,
    },
    buttonText: {
      type: String,
      default: '',
      trim: true,
      maxlength: 80,
    },
    buttonUrl: {
      type: String,
      default: '',
      trim: true,
    },
    isVisible: {
      type: Boolean,
      default: true,
      index: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
    status: {
      type: String,
      enum: PUBLISH_STATUSES,
      default: 'published',
      index: true,
    },
    animationPreset: {
      type: String,
      enum: ['fade-up', 'reveal', 'slide', 'parallax', 'none'],
      default: 'fade-up',
    },
  },
  {
    timestamps: true,
  }
);

homepageSectionSchema.index({ isVisible: 1, status: 1, displayOrder: 1 });

module.exports = mongoose.model('HomepageSection', homepageSectionSchema);
