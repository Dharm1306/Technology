const mongoose = require('mongoose');

const teamMemberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Team member name is required'],
      trim: true,
      maxlength: 120,
    },
    designation: {
      type: String,
      required: [true, 'Designation is required'],
      trim: true,
      maxlength: 120,
    },
    profileImage: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
      altText: { type: String, default: '' },
    },
    biography: {
      type: String,
      default: '',
      trim: true,
      maxlength: 3000,
    },
    skills: {
      type: [String],
      default: [],
    },
    socialLinks: [
      {
        platform: { type: String, required: true, trim: true },
        url: { type: String, required: true, trim: true },
      },
    ],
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

teamMemberSchema.index({ isActive: 1, displayOrder: 1 });

module.exports = mongoose.model('TeamMember', teamMemberSchema);
