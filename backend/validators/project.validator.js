const { z } = require('zod');
const { mediaAssetSchema, optionalUrlSchema } = require('./common.validator');
const { PROJECT_TYPES, PUBLISH_STATUSES } = require('../config/constants');

const createProjectSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: z.string().trim().max(120).optional(),
  shortDescription: z.string().trim().max(500).optional().default(''),
  description: z.string().trim().min(10),
  category: z.string().trim().min(2).max(100),
  technologies: z.array(z.string().trim().min(1)).optional().default([]),
  thumbnail: mediaAssetSchema.optional(),
  screenshots: z.array(mediaAssetSchema).optional().default([]),
  videoUrl: optionalUrlSchema.optional().default(''),
  githubUrl: optionalUrlSchema.optional().default(''),
  liveDemoUrl: optionalUrlSchema.optional().default(''),
  features: z.array(z.string().trim().min(1)).optional().default([]),
  challenges: z.array(z.string().trim().min(1)).optional().default([]),
  solutions: z.array(z.string().trim().min(1)).optional().default([]),
  clientRequirements: z.string().max(3000).optional().default(''),
  problemStatement: z.string().max(3000).optional().default(''),
  developmentProcess: z.string().max(4000).optional().default(''),
  developmentDuration: z.string().trim().max(100).optional().default(''),
  projectResults: z.string().max(3000).optional().default(''),
  completionDate: z.string().optional().nullable(),
  seo: z
    .object({
      metaTitle: z.string().trim().max(120).optional().default(''),
      metaDescription: z.string().trim().max(320).optional().default(''),
      keywords: z.array(z.string().trim().min(1)).optional().default([]),
      ogImage: optionalUrlSchema.optional().default(''),
      canonicalUrl: optionalUrlSchema.optional().default(''),
    })
    .optional(),
  projectType: z.enum(PROJECT_TYPES).optional().default('client'),
  clientName: z.string().trim().max(150).optional().default(''),
  isFeatured: z.boolean().optional().default(false),
  status: z.enum(PUBLISH_STATUSES).optional().default('draft'),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updateProjectSchema = createProjectSchema.partial();

module.exports = { createProjectSchema, updateProjectSchema };
