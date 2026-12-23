const { z } = require('zod');
const { mediaAssetSchema, optionalUrlSchema } = require('./common.validator');
const { PUBLISH_STATUSES } = require('../config/constants');

const SECTION_KEYS = [
  'hero',
  'about',
  'statistics',
  'services',
  'projects',
  'technologies',
  'process',
  'benefits',
  'platforms',
  'testimonials',
  'blog',
  'pricing',
  'faqs',
  'contact_cta',
];

const createSectionSchema = z.object({
  sectionKey: z.enum(SECTION_KEYS),
  heading: z.string().trim().max(250).optional().default(''),
  subtitle: z.string().trim().max(300).optional().default(''),
  description: z.string().trim().max(1000).optional().default(''),
  backgroundImage: mediaAssetSchema.optional(),
  backgroundColor: z.string().trim().max(40).optional().default(''),
  buttonText: z.string().trim().max(80).optional().default(''),
  buttonUrl: optionalUrlSchema.optional().default(''),
  isVisible: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
  status: z.enum(PUBLISH_STATUSES).optional().default('published'),
  animationPreset: z
    .enum(['fade-up', 'reveal', 'slide', 'parallax', 'none'])
    .optional()
    .default('fade-up'),
});

const updateSectionSchema = createSectionSchema.partial();

module.exports = { createSectionSchema, updateSectionSchema, SECTION_KEYS };
