const { z } = require('zod');
const { mediaAssetSchema, optionalUrlSchema } = require('./common.validator');
const { PLATFORM_TYPES } = require('../config/constants');

const createPlatformSchema = z.object({
  name: z.string().trim().min(2).max(100),
  platformType: z.enum(PLATFORM_TYPES),
  logo: mediaAssetSchema.optional(),
  profileUrl: optionalUrlSchema.refine((v) => v.length > 0, {
    message: 'Profile URL is required',
  }),
  buttonText: z.string().trim().min(1).max(60).optional().default('Hire Us'),
  description: z.string().trim().max(300).optional().default(''),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updatePlatformSchema = createPlatformSchema.partial();

module.exports = { createPlatformSchema, updatePlatformSchema };
