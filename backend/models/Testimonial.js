const mongoose = require('mongoose');
const { APPROVAL_STATUSES } = require('../config/constants');

const testimonialSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      maxlength: 120,
    },
    clientImage: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
      altText: { type: String, default: '' },
    },
    companyName: {
      type: String,
      default: '',
      trim: true,
      maxlength: 150,
    },
    designation: {
      type: String,
      default: '',
      trim: true,
      maxlength: 120,
    },
    projectName: {
      type: String,
      default: '',
      trim: true,
      maxlength: 160,
    },
    review: {
      type: String,
      required: [true, 'Review text is required'],
      trim: true,
      maxlength: 2000,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
      default: 5,
    },
    approvalStatus: {
      type: String,
      enum: APPROVAL_STATUSES,
      default: 'pending',
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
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

testimonialSchema.index({ approvalStatus: 1, displayOrder: 1 });

module.exports = mongoose.model('Testimonial', testimonialSchema);
