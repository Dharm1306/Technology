const { z } = require('zod');
const { mediaAssetSchema, optionalUrlSchema } = require('./common.validator');

const createTeamSchema = z.object({
  name: z.string().trim().min(2).max(120),
  designation: z.string().trim().min(2).max(120),
  profileImage: mediaAssetSchema.optional(),
  biography: z.string().trim().max(3000).optional().default(''),
  skills: z.array(z.string().trim().min(1)).optional().default([]),
  socialLinks: z
    .array(
      z.object({
        platform: z.string().trim().min(1).max(60),
        url: optionalUrlSchema,
      })
    )
    .optional()
    .default([]),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updateTeamSchema = createTeamSchema.partial();

module.exports = { createTeamSchema, updateTeamSchema };
