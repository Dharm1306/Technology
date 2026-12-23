const { z } = require('zod');
const { mediaAssetSchema, optionalUrlSchema } = require('./common.validator');

const ctaButtonSchema = z.object({
  label: z.string().trim().min(1).max(60),
  url: optionalUrlSchema,
  variant: z.enum(['primary', 'secondary', 'outline']).optional().default('primary'),
  openInNewTab: z.boolean().optional().default(false),
});

const createHeroSchema = z.object({
  mainHeading: z.string().trim().min(3).max(250),
  subHeading: z.string().trim().max(600).optional().default(''),
  description: z.string().trim().max(800).optional().default(''),
  highlightedWords: z.array(z.string().trim().min(1)).optional().default([]),
  animatedTexts: z.array(z.string().trim().min(1)).optional().default([]),
  threeDAssetUrl: optionalUrlSchema.optional().default(''),
  availabilityStatus: z.boolean().optional().default(true),
  availabilityText: z.string().trim().max(120).optional().default(''),
  animationPreset: z
    .enum(['cinematic', 'minimal', 'bold', 'none'])
    .optional()
    .default('cinematic'),
  backgroundImages: z.array(mediaAssetSchema).optional().default([]),
  backgroundVideos: z
    .array(
      z.object({
        url: optionalUrlSchema,
        posterUrl: optionalUrlSchema.optional().default(''),
      })
    )
    .optional()
    .default([]),
  ctaButtons: z.array(ctaButtonSchema).optional().default([]),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updateHeroSchema = createHeroSchema.partial();

module.exports = { createHeroSchema, updateHeroSchema };
