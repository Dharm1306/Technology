const { z } = require('zod');
const { optionalUrlSchema } = require('./common.validator');

const createNavigationSchema = z.object({
  label: z.string().trim().min(1).max(60),
  url: optionalUrlSchema.refine((v) => v.length > 0, 'URL is required'),
  isExternal: z.boolean().optional().default(false),
  isButton: z.boolean().optional().default(false),
  location: z.enum(['header', 'footer', 'both']).optional().default('header'),
  isVisible: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updateNavigationSchema = createNavigationSchema.partial();

module.exports = { createNavigationSchema, updateNavigationSchema };
