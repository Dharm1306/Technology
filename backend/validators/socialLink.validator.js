const { z } = require('zod');
const { optionalUrlSchema } = require('./common.validator');

const createSocialLinkSchema = z.object({
  platform: z.string().trim().min(1).max(60),
  url: optionalUrlSchema.refine((v) => v.length > 0, 'Profile URL is required'),
  icon: z.string().trim().max(80).optional().default(''),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updateSocialLinkSchema = createSocialLinkSchema.partial();

module.exports = { createSocialLinkSchema, updateSocialLinkSchema };
