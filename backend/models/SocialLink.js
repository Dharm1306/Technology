const mongoose = require('mongoose');

const socialLinkSchema = new mongoose.Schema(
  {
    platform: {
      type: String,
      required: [true, 'Platform name is required'],
      trim: true,
      maxlength: 60,
    },
    url: {
      type: String,
      required: [true, 'Profile URL is required'],
      trim: true,
    },
    icon: {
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

socialLinkSchema.index({ isActive: 1, displayOrder: 1 });

module.exports = mongoose.model('SocialLink', socialLinkSchema);
