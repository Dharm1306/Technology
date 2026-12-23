const mongoose = require('mongoose');

const ctaButtonSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true, maxlength: 60 },
    url: { type: String, required: true, trim: true },
    variant: {
      type: String,
      enum: ['primary', 'secondary', 'outline'],
      default: 'primary',
    },
    openInNewTab: { type: Boolean, default: false },
  },
  { _id: false }
);

const heroSectionSchema = new mongoose.Schema(
  {
    mainHeading: {
      type: String,
      required: [true, 'Main heading is required'],
      trim: true,
      maxlength: 250,
    },
    subHeading: {
      type: String,
      default: '',
      trim: true,
      maxlength: 600,
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxlength: 800,
    },
    highlightedWords: {
      type: [String],
      default: [],
    },
    animatedTexts: {
      type: [String],
      default: [],
    },
    threeDAssetUrl: {
      type: String,
      default: '',
      trim: true,
    },
    availabilityStatus: {
      type: Boolean,
      default: true,
    },
    availabilityText: {
      type: String,
      default: '',
      trim: true,
      maxlength: 120,
    },
    animationPreset: {
      type: String,
      enum: ['cinematic', 'minimal', 'bold', 'none'],
      default: 'cinematic',
    },
    backgroundImages: [
      {
        url: { type: String, required: true, trim: true },
        publicId: { type: String, default: '' },
        altText: { type: String, default: '' },
      },
    ],
    backgroundVideos: [
      {
        url: { type: String, required: true, trim: true },
        posterUrl: { type: String, default: '' },
      },
    ],
    ctaButtons: {
      type: [ctaButtonSchema],
      default: [],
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
  },
  {
    timestamps: true,
  }
);

heroSectionSchema.index({ isActive: 1, displayOrder: 1 });

module.exports = mongoose.model('HeroSection', heroSectionSchema);
