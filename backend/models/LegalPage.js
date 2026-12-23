const mongoose = require('mongoose');
const { LEGAL_PAGE_TYPES } = require('../config/constants');

const legalPageSchema = new mongoose.Schema(
  {
    pageType: {
      type: String,
      enum: LEGAL_PAGE_TYPES,
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Legal page title is required'],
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
    content: {
      type: String,
      required: [true, 'Legal page content is required'],
    },
    version: {
      type: String,
      default: '1.0',
      trim: true,
    },
    effectiveDate: {
      type: Date,
      default: Date.now,
    },
    isPublished: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('LegalPage', legalPageSchema);
