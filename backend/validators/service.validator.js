const { z } = require('zod');
const { mediaAssetSchema, optionalUrlSchema } = require('./common.validator');

const createServiceSchema = z.object({
  name: z.string().trim().min(2).max(150),
  slug: z.string().trim().max(120).optional(),
  shortDescription: z.string().trim().max(400).optional().default(''),
  description: z.string().trim().min(10),
  icon: z.string().trim().max(250).optional().default(''),
  thumbnail: mediaAssetSchema.optional(),
  seo: z
    .object({
      metaTitle: z.string().trim().max(120).optional().default(''),
      metaDescription: z.string().trim().max(320).optional().default(''),
      keywords: z.array(z.string().trim().min(1)).optional().default([]),
      ogImage: optionalUrlSchema.optional().default(''),
      canonicalUrl: optionalUrlSchema.optional().default(''),
    })
    .optional(),
  features: z.array(z.string().trim().min(1)).optional().default([]),
  technologies: z.array(z.string().trim().min(1)).optional().default([]),
  startingPrice: z.number().min(0).optional().default(0),
  currency: z.string().trim().min(3).max(5).optional().default('USD'),
  deliveryTime: z.string().trim().max(100).optional().default(''),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updateServiceSchema = createServiceSchema.partial();

module.exports = { createServiceSchema, updateServiceSchema };
