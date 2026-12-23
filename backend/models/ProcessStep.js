const mongoose = require('mongoose');

const processStepSchema = new mongoose.Schema(
  {
    stepNumber: {
      type: String,
      required: [true, 'Step number is required'],
      trim: true,
      maxlength: 10,
    },
    title: {
      type: String,
      required: [true, 'Step title is required'],
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: [true, 'Step description is required'],
      trim: true,
      maxlength: 1000,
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

processStepSchema.index({ isActive: 1, displayOrder: 1 });

module.exports = mongoose.model('ProcessStep', processStepSchema);
