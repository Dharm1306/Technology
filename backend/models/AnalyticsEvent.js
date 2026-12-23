const mongoose = require('mongoose');
const { ANALYTICS_EVENT_TYPES } = require('../config/constants');

const analyticsEventSchema = new mongoose.Schema(
  {
    eventType: {
      type: String,
      enum: ANALYTICS_EVENT_TYPES,
      required: true,
      index: true,
    },
    path: {
      type: String,
      default: '/',
      trim: true,
      maxlength: 300,
      index: true,
    },
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      default: null,
      index: true,
    },
    platformId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'FreelancingPlatform',
      default: null,
      index: true,
    },
    referrer: {
      type: String,
      default: '',
      maxlength: 500,
    },
    visitorHash: {
      type: String,
      default: 'anonymous',
      index: true,
    },
    deviceCategory: {
      type: String,
      enum: ['desktop', 'mobile', 'tablet', 'bot', 'unknown'],
      default: 'unknown',
    },
    monthKey: {
      type: String,
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

analyticsEventSchema.index({ eventType: 1, monthKey: 1 });
analyticsEventSchema.index({ createdAt: -1 });

module.exports = mongoose.model('AnalyticsEvent', analyticsEventSchema);
