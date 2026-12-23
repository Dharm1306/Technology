const mongoose = require('mongoose');

const navigationSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: [true, 'Navigation label is required'],
      trim: true,
      maxlength: 60,
    },
    url: {
      type: String,
      required: [true, 'Navigation URL is required'],
      trim: true,
    },
    isExternal: {
      type: Boolean,
      default: false,
    },
    isButton: {
      type: Boolean,
      default: false,
    },
    location: {
      type: String,
      enum: ['header', 'footer', 'both'],
      default: 'header',
      index: true,
    },
    isVisible: {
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

navigationSchema.index({ location: 1, isVisible: 1, displayOrder: 1 });

module.exports = mongoose.model('Navigation', navigationSchema);
