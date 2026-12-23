const { z } = require('zod');
const { mediaAssetSchema, optionalUrlSchema } = require('./common.validator');

const upsertAboutSchema = z.object({
  heading: z.string().trim().min(2).max(200),
  subHeading: z.string().trim().max(400).optional().default(''),
  introduction: z.string().max(5000).optional().default(''),
  mission: z.string().max(2000).optional().default(''),
  vision: z.string().max(2000).optional().default(''),
  coreValues: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(120),
        description: z.string().trim().max(500).optional().default(''),
        icon: z.string().trim().max(80).optional().default(''),
      })
    )
    .optional(),
  founder: z
    .object({
      name: z.string().trim().max(120).optional().default(''),
      title: z.string().trim().max(120).optional().default(''),
      bio: z.string().max(3000).optional().default(''),
      quote: z.string().max(500).optional().default(''),
      image: mediaAssetSchema.optional(),
    })
    .optional(),
  developmentApproach: z.string().max(3000).optional().default(''),
  whyChooseUs: z.string().max(2000).optional().default(''),
  images: z.array(mediaAssetSchema).optional(),
  ctaButton: z
    .object({
      label: z.string().trim().max(60).optional().default(''),
      url: optionalUrlSchema.optional().default(''),
    })
    .optional(),
  isActive: z.boolean().optional().default(true),
});

module.exports = { upsertAboutSchema };
