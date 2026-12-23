const { z } = require('zod');
const { mediaAssetSchema } = require('./common.validator');
const { APPROVAL_STATUSES } = require('../config/constants');

const publicTestimonialSchema = z.object({
  clientName: z.string().trim().min(2).max(120),
  companyName: z.string().trim().max(150).optional().default(''),
  designation: z.string().trim().max(120).optional().default(''),
  projectName: z.string().trim().max(160).optional().default(''),
  review: z.string().trim().min(10).max(2000),
  rating: z.number().int().min(1).max(5).default(5),
});

const createTestimonialSchema = publicTestimonialSchema.extend({
  clientImage: mediaAssetSchema.optional(),
  approvalStatus: z.enum(APPROVAL_STATUSES).optional().default('approved'),
  isActive: z.boolean().optional().default(true),
  isFeatured: z.boolean().optional().default(false),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updateTestimonialSchema = createTestimonialSchema.partial();

module.exports = {
  publicTestimonialSchema,
  createTestimonialSchema,
  updateTestimonialSchema,
};
