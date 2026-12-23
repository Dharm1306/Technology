const { z } = require('zod');
const { mediaAssetSchema, optionalUrlSchema } = require('./common.validator');
const { PUBLISH_STATUSES } = require('../config/constants');

const createBlogSchema = z.object({
  title: z.string().trim().min(3).max(220),
  slug: z.string().trim().max(120).optional(),
  excerpt: z.string().trim().max(500).optional().default(''),
  content: z.string().trim().min(20),
  thumbnail: mediaAssetSchema.optional(),
  author: z.object({
    name: z.string().trim().min(2).max(120),
    designation: z.string().trim().max(120).optional().default(''),
    avatarUrl: optionalUrlSchema.optional().default(''),
  }),
  category: z.string().trim().min(2).max(100),
  tags: z.array(z.string().trim().min(1)).optional().default([]),
  status: z.enum(PUBLISH_STATUSES).optional().default('draft'),
  publishedAt: z.string().datetime().optional().nullable(),
  readingTime: z.string().trim().max(40).optional().default(''),
  seo: z
    .object({
      metaTitle: z.string().trim().max(120).optional().default(''),
      metaDescription: z.string().trim().max(320).optional().default(''),
      keywords: z.array(z.string().trim().min(1)).optional().default([]),
      ogImage: optionalUrlSchema.optional().default(''),
      canonicalUrl: optionalUrlSchema.optional().default(''),
    })
    .optional(),
});

const updateBlogSchema = createBlogSchema.partial();

module.exports = { createBlogSchema, updateBlogSchema };
