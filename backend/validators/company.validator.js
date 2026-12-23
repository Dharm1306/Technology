const { z } = require('zod');
const {
  mediaAssetSchema,
  optionalUrlSchema,
  socialLinkSchema,
} = require('./common.validator');

const upsertCompanySchema = z.object({
  companyName: z.string().trim().min(2).max(150),
  logo: mediaAssetSchema.optional(),
  favicon: z
    .object({
      url: optionalUrlSchema.default(''),
      publicId: z.string().trim().optional().default(''),
    })
    .optional(),
  tagline: z.string().trim().max(300).optional().default(''),
  aboutCompany: z.string().trim().max(5000).optional().default(''),
  mission: z.string().trim().max(2000).optional().default(''),
  vision: z.string().trim().max(2000).optional().default(''),
  founder: z
    .object({
      name: z.string().trim().max(120).optional().default(''),
      title: z.string().trim().max(120).optional().default(''),
      bio: z.string().trim().max(3000).optional().default(''),
      image: mediaAssetSchema.optional(),
      quote: z.string().trim().max(500).optional().default(''),
    })
    .optional(),
  contact: z
    .object({
      email: z.string().trim().email().or(z.literal('')).optional().default(''),
      supportEmail: z
        .string()
        .trim()
        .email()
        .or(z.literal(''))
        .optional()
        .default(''),
      phone: z.string().trim().max(40).optional().default(''),
      whatsapp: z.string().trim().max(40).optional().default(''),
      address: z.string().trim().max(300).optional().default(''),
      city: z.string().trim().max(100).optional().default(''),
      country: z.string().trim().max(100).optional().default(''),
      workingHours: z.string().trim().max(150).optional().default(''),
      websiteUrl: optionalUrlSchema.optional().default(''),
    })
    .optional(),
  socialLinks: z.array(socialLinkSchema).optional(),
});

module.exports = { upsertCompanySchema };
