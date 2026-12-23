const mongoose = require('mongoose');

const seoSchema = new mongoose.Schema(
  {
    pageKey: {
      type: String,
      required: [true, 'Page key is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    metaTitle: {
      type: String,
      required: [true, 'Meta title is required'],
      trim: true,
      maxlength: 120,
    },
    metaDescription: {
      type: String,
      required: [true, 'Meta description is required'],
      trim: true,
      maxlength: 320,
    },
    keywords: {
      type: [String],
      default: [],
    },
    ogImage: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
      altText: { type: String, default: '' },
    },
    canonicalUrl: {
      type: String,
      default: '',
      trim: true,
    },
    robots: {
      type: String,
      default: 'index, follow',
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('SEO', seoSchema);
