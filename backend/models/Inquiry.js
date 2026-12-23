const mongoose = require('mongoose');
const { INQUIRY_STATUSES } = require('../config/constants');

const emailStatusSubSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ['pending', 'sent', 'failed', 'skipped'],
      default: 'pending',
    },
    attempts: { type: Number, default: 0 },
    lastAttemptAt: { type: Date, default: null },
    sentAt: { type: Date, default: null },
    providerMessageId: { type: String, default: '' },
    errorMessage: { type: String, default: '' },
  },
  { _id: false }
);

const inquiryReplySubSchema = new mongoose.Schema(
  {
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    sentBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null,
    },
    sentAt: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ['sent', 'failed'],
      default: 'sent',
    },
    errorMessage: { type: String, default: '' },
  },
  { _id: false }
);

const inquirySchema = new mongoose.Schema(
  {
    inquiryNumber: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },
    clientName: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: [true, 'Client email is required'],
      trim: true,
      lowercase: true,
      index: true,
    },
    phone: {
      type: String,
      default: '',
      trim: true,
      maxlength: 40,
    },
    companyName: {
      type: String,
      default: '',
      trim: true,
      maxlength: 150,
    },
    requiredService: {
      type: String,
      required: [true, 'Required service is required'],
      trim: true,
      index: true,
    },
    projectTitle: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: 200,
    },
    projectDescription: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      maxlength: 5000,
    },
    budget: {
      type: String,
      default: '',
      trim: true,
      maxlength: 100,
    },
    deadline: {
      type: String,
      default: '',
      trim: true,
      maxlength: 100,
    },
    referenceUrl: {
      type: String,
      default: '',
      trim: true,
    },
    contactMethod: {
      type: String,
      enum: ['email', 'phone', 'whatsapp', 'video_call', 'other'],
      default: 'email',
    },
    status: {
      type: String,
      enum: INQUIRY_STATUSES,
      default: 'new',
      index: true,
    },
    adminNotes: {
      type: String,
      default: '',
      maxlength: 5000,
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
    readAt: {
      type: Date,
      default: null,
    },
    emailDelivery: {
      adminNotification: {
        type: emailStatusSubSchema,
        default: () => ({}),
      },
      clientConfirmation: {
        type: emailStatusSubSchema,
        default: () => ({}),
      },
    },
    sourceIpHash: {
      type: String,
      default: '',
    },
    privacyConsent: {
      type: Boolean,
      default: true,
    },
    replies: {
      type: [inquiryReplySubSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

inquirySchema.pre('save', async function generateInquiryNumber(next) {
  if (this.inquiryNumber) return next();
  const year = new Date().getFullYear();
  const suffix = String(Date.now()).slice(-6);
  const rand = Math.random().toString(36).slice(2, 5).toUpperCase();
  this.inquiryNumber = `ANJ-${year}-${suffix}${rand}`;
  return next();
});

inquirySchema.index({ createdAt: -1 });
inquirySchema.index({ status: 1, isRead: 1, createdAt: -1 });

module.exports = mongoose.model('Inquiry', inquirySchema);
