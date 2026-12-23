const mongoose = require('mongoose');
const { PLATFORM_TYPES } = require('../config/constants');

const freelancingPlatformSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Platform name is required'],
      trim: true,
      maxlength: 100,
    },
    platformType: {
      type: String,
      enum: PLATFORM_TYPES,
      required: true,
      index: true,
    },
    logo: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
      altText: { type: String, default: '' },
    },
    profileUrl: {
      type: String,
      required: [true, 'Profile URL is required'],
      trim: true,
    },
    buttonText: {
      type: String,
      default: 'Hire Us',
      trim: true,
      maxlength: 60,
    },
    description: {
      type: String,
      default: '',
      maxlength: 300,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
    clickCount: {
      type: Number,
      default: 0,
    },
    lastClickedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

freelancingPlatformSchema.index({ isActive: 1, displayOrder: 1 });

module.exports = mongoose.model(
  'FreelancingPlatform',
  freelancingPlatformSchema
);
