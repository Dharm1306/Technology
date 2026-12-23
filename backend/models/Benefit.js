const mongoose = require('mongoose');

const benefitSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Benefit title is required'],
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxlength: 600,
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

benefitSchema.index({ isActive: 1, displayOrder: 1 });

module.exports = mongoose.model('Benefit', benefitSchema);
