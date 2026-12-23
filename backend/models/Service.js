const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Service name is required'],
      trim: true,
      maxlength: 150,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    shortDescription: {
      type: String,
      default: '',
      trim: true,
      maxlength: 400,
    },
    description: {
      type: String,
      required: [true, 'Service description is required'],
    },
    icon: {
      type: String,
      default: '',
      trim: true,
    },
    thumbnail: {
      url: { type: String, default: '', trim: true },
      publicId: { type: String, default: '' },
      altText: { type: String, default: '' },
    },
    seo: {
      metaTitle: { type: String, default: '', trim: true, maxlength: 120 },
      metaDescription: { type: String, default: '', trim: true, maxlength: 320 },
      keywords: { type: [String], default: [] },
      ogImage: { type: String, default: '', trim: true },
      canonicalUrl: { type: String, default: '', trim: true },
    },
    features: {
      type: [String],
      default: [],
    },
    technologies: {
      type: [String],
      default: [],
    },
    startingPrice: {
      type: Number,
      min: 0,
      default: 0,
    },
    currency: {
      type: String,
      default: 'USD',
      uppercase: true,
      trim: true,
    },
    deliveryTime: {
      type: String,
      default: '',
      trim: true,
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

serviceSchema.index({ isActive: 1, displayOrder: 1 });

module.exports = mongoose.model('Service', serviceSchema);
