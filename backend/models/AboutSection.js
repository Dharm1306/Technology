const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema(
  {
    url: { type: String, default: '', trim: true },
    publicId: { type: String, default: '' },
    altText: { type: String, default: '' },
  },
  { _id: false }
);

const aboutSectionSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'default',
      unique: true,
    },
    heading: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    subHeading: {
      type: String,
      default: '',
      trim: true,
      maxlength: 400,
    },
    introduction: {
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
    coreValues: {
      type: [
        {
          title: { type: String, required: true, trim: true },
          description: { type: String, default: '', trim: true },
          icon: { type: String, default: '' },
        },
      ],
      default: [],
    },
    founder: {
      name: { type: String, default: '', trim: true },
      title: { type: String, default: '', trim: true },
      bio: { type: String, default: '', maxlength: 3000 },
      quote: { type: String, default: '', maxlength: 500 },
      image: { type: assetSchema, default: () => ({}) },
    },
    developmentApproach: {
      type: String,
      default: '',
      maxlength: 3000,
    },
    whyChooseUs: {
      type: String,
      default: '',
      maxlength: 2000,
    },
    images: {
      type: [assetSchema],
      default: [],
    },
    ctaButton: {
      label: { type: String, default: '' },
      url: { type: String, default: '' },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('AboutSection', aboutSectionSchema);
