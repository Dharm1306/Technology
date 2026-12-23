const { z } = require('zod');
const { optionalUrlSchema } = require('./common.validator');

const footerLinkSchema = z.object({
  label: z.string().trim().min(1).max(80),
  url: optionalUrlSchema.refine((v) => v.length > 0, 'URL is required'),
  isExternal: z.boolean().optional().default(false),
});

const upsertFooterSchema = z.object({
  heading: z.string().trim().max(200).optional().default(''),
  subHeading: z.string().trim().max(400).optional().default(''),
  ctaButton: z
    .object({
      label: z.string().trim().max(60).optional().default(''),
      url: optionalUrlSchema.optional().default(''),
    })
    .optional(),
  description: z.string().max(800).optional().default(''),
  giantWordmark: z.string().trim().max(30).optional().default(''),
  copyrightText: z.string().trim().max(200).optional().default(''),
  navigationLinks: z.array(footerLinkSchema).optional(),
  legalLinks: z.array(footerLinkSchema).optional(),
  showServices: z.boolean().optional().default(true),
  showPlatforms: z.boolean().optional().default(true),
  showSocialLinks: z.boolean().optional().default(true),
  showContactInfo: z.boolean().optional().default(true),
});

module.exports = { upsertFooterSchema };
