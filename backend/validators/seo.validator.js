const { z } = require('zod');
const { mediaAssetSchema, optionalUrlSchema } = require('./common.validator');

const upsertSeoSchema = z.object({
  pageKey: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .toLowerCase()
    .regex(/^[a-z0-9-_]+$/, 'pageKey must contain only lowercase letters, numbers, hyphens, or underscores'),
  metaTitle: z.string().trim().min(3).max(120),
  metaDescription: z.string().trim().min(10).max(320),
  keywords: z.array(z.string().trim().min(1)).optional().default([]),
  ogImage: mediaAssetSchema.optional(),
  canonicalUrl: optionalUrlSchema.optional().default(''),
  robots: z.string().trim().max(100).optional().default('index, follow'),
  isActive: z.boolean().optional().default(true),
});

const updateSeoSchema = upsertSeoSchema.partial();

module.exports = { upsertSeoSchema, updateSeoSchema };
