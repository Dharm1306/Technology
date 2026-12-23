const { z } = require('zod');
const { LEGAL_PAGE_TYPES } = require('../config/constants');

const createLegalSchema = z.object({
  pageType: z.enum(LEGAL_PAGE_TYPES),
  title: z.string().trim().min(2).max(200),
  slug: z.string().trim().max(120).optional(),
  content: z.string().trim().min(20),
  version: z.string().trim().max(30).optional().default('1.0'),
  effectiveDate: z.string().datetime().optional(),
  isPublished: z.boolean().optional().default(true),
});

const updateLegalSchema = createLegalSchema.partial();

module.exports = { createLegalSchema, updateLegalSchema };
