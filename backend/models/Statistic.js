const mongoose = require('mongoose');

const statisticSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: [true, 'Statistic label is required'],
      trim: true,
      maxlength: 100,
    },
    value: {
      type: Number,
      required: [true, 'Statistic value is required'],
      min: 0,
    },
    suffix: {
      type: String,
      default: '',
      trim: true,
      maxlength: 15,
    },
    prefix: {
      type: String,
      default: '',
      trim: true,
      maxlength: 15,
    },
    icon: {
      type: String,
      default: '',
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxlength: 250,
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

statisticSchema.index({ isActive: 1, displayOrder: 1 });

module.exports = mongoose.model('Statistic', statisticSchema);
