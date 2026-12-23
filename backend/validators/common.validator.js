const { z } = require('zod');

const optionalUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) => val === '' || /^https?:\/\/.+/i.test(val) || val.startsWith('/'),
    'Must be a valid HTTP/HTTPS URL or relative path'
  );

const mediaAssetSchema = z.object({
  url: optionalUrlSchema.default(''),
  publicId: z.string().trim().optional().default(''),
  altText: z.string().trim().max(250).optional().default(''),
});

const socialLinkSchema = z.object({
  platform: z.string().trim().min(1).max(60),
  url: optionalUrlSchema,
  icon: z.string().trim().max(120).optional().default(''),
  isActive: z.boolean().optional().default(true),
});

module.exports = {
  optionalUrlSchema,
  mediaAssetSchema,
  socialLinkSchema,
};
