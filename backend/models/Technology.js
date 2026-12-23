const mongoose = require('mongoose');
const { TECHNOLOGY_CATEGORIES } = require('../config/constants');

const technologySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Technology name is required'],
      trim: true,
      unique: true,
      maxlength: 100,
    },
    logo: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
      altText: { type: String, default: '' },
    },
    category: {
      type: String,
      enum: TECHNOLOGY_CATEGORIES,
      required: true,
      index: true,
    },
    experience: {
      type: String,
      default: '',
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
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

technologySchema.index({ isActive: 1, category: 1, displayOrder: 1 });

module.exports = mongoose.model('Technology', technologySchema);
