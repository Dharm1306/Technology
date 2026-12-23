const mongoose = require('mongoose');
const { PROJECT_TYPES, PUBLISH_STATUSES } = require('../config/constants');

const mediaItemSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, default: '' },
    altText: { type: String, default: '' },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: 200,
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
      maxlength: 500,
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
    },
    category: {
      type: String,
      required: [true, 'Project category is required'],
      trim: true,
      index: true,
    },
    technologies: {
      type: [String],
      default: [],
      index: true,
    },
    thumbnail: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
      altText: { type: String, default: '' },
    },
    screenshots: {
      type: [mediaItemSchema],
      default: [],
    },
    videoUrl: {
      type: String,
      default: '',
      trim: true,
    },
    githubUrl: {
      type: String,
      default: '',
      trim: true,
    },
    liveDemoUrl: {
      type: String,
      default: '',
      trim: true,
    },
    features: {
      type: [String],
      default: [],
    },
    challenges: {
      type: [String],
      default: [],
    },
    solutions: {
      type: [String],
      default: [],
    },
    clientRequirements: {
      type: String,
      default: '',
      maxlength: 3000,
    },
    problemStatement: {
      type: String,
      default: '',
      maxlength: 3000,
    },
    developmentProcess: {
      type: String,
      default: '',
      maxlength: 4000,
    },
    developmentDuration: {
      type: String,
      default: '',
      trim: true,
      maxlength: 100,
    },
    projectResults: {
      type: String,
      default: '',
      maxlength: 3000,
    },
    completionDate: {
      type: Date,
      default: null,
    },
    seo: {
      metaTitle: { type: String, default: '', trim: true, maxlength: 120 },
      metaDescription: { type: String, default: '', trim: true, maxlength: 320 },
      keywords: { type: [String], default: [] },
      ogImage: { type: String, default: '', trim: true },
      canonicalUrl: { type: String, default: '', trim: true },
    },
    projectType: {
      type: String,
      enum: PROJECT_TYPES,
      default: 'client',
      index: true,
    },
    clientName: {
      type: String,
      default: '',
      trim: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    status: {
      type: String,
      enum: PUBLISH_STATUSES,
      default: 'draft',
      index: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.index({ status: 1, isFeatured: -1, displayOrder: 1 });
projectSchema.index({ title: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Project', projectSchema);
