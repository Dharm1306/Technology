const { z } = require('zod');
const { optionalUrlSchema } = require('./common.validator');
const { INQUIRY_STATUSES } = require('../config/constants');

const createInquirySchema = z.object({
  clientName: z.string().trim().min(2).max(120),
  email: z.string().trim().email('Valid email address is required').toLowerCase(),
  phone: z.string().trim().max(40).optional().default(''),
  companyName: z.string().trim().max(150).optional().default(''),
  requiredService: z.string().trim().min(2).max(150),
  projectTitle: z.string().trim().min(3).max(200),
  projectDescription: z.string().trim().min(10).max(5000),
  budget: z.string().trim().max(100).optional().default(''),
  deadline: z.string().trim().max(100).optional().default(''),
  referenceUrl: optionalUrlSchema.optional().default(''),
  contactMethod: z
    .enum(['email', 'phone', 'whatsapp', 'video_call', 'other'])
    .optional()
    .default('email'),
  privacyConsent: z.boolean().optional().default(true),
  // Optional honeypot anti-spam field; must stay empty for legitimate submissions
  website: z.string().optional().default(''),
});

const replyInquirySchema = z.object({
  subject: z.string().trim().min(2).max(200),
  message: z.string().trim().min(5).max(5000),
});

const updateInquirySchema = z.object({
  status: z.enum(INQUIRY_STATUSES).optional(),
  adminNotes: z.string().max(5000).optional(),
  isRead: z.boolean().optional(),
});

const retryInquiryEmailSchema = z.object({
  target: z.enum(['all', 'admin', 'client']).optional().default('all'),
});

module.exports = {
  createInquirySchema,
  updateInquirySchema,
  replyInquirySchema,
  retryInquiryEmailSchema,
};
