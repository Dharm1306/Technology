const mongoose = require('mongoose');
const { PUBLISH_STATUSES } = require('../config/constants');

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Blog title is required'],
      trim: true,
      maxlength: 220,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    excerpt: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
    },
    content: {
      type: String,
      required: [true, 'Blog content is required'],
    },
    thumbnail: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
      altText: { type: String, default: '' },
    },
    author: {
      name: { type: String, required: true, trim: true, maxlength: 120 },
      designation: { type: String, default: '', trim: true },
      avatarUrl: { type: String, default: '' },
    },
    category: {
      type: String,
      required: [true, 'Blog category is required'],
      trim: true,
      index: true,
    },
    tags: {
      type: [String],
      default: [],
      index: true,
    },
    status: {
      type: String,
      enum: PUBLISH_STATUSES,
      default: 'draft',
      index: true,
    },
    publishedAt: {
      type: Date,
      default: null,
      index: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    readingTime: {
      type: String,
      default: '',
      trim: true,
      maxlength: 40,
    },
    seo: {
      metaTitle: { type: String, default: '', trim: true, maxlength: 120 },
      metaDescription: { type: String, default: '', trim: true, maxlength: 320 },
      keywords: { type: [String], default: [] },
      ogImage: { type: String, default: '', trim: true },
      canonicalUrl: { type: String, default: '', trim: true },
    },
  },
  {
    timestamps: true,
  }
);

blogSchema.index({ status: 1, publishedAt: -1 });
blogSchema.index({ title: 'text', excerpt: 'text', content: 'text', tags: 'text' });

module.exports = mongoose.model('Blog', blogSchema);
