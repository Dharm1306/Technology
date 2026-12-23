const { z } = require('zod');
const { mediaAssetSchema } = require('./common.validator');
const { TECHNOLOGY_CATEGORIES } = require('../config/constants');

const createTechnologySchema = z.object({
  name: z.string().trim().min(1).max(100),
  logo: mediaAssetSchema.optional(),
  category: z.enum(TECHNOLOGY_CATEGORIES),
  experience: z.string().trim().max(100).optional().default(''),
  description: z.string().trim().max(500).optional().default(''),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updateTechnologySchema = createTechnologySchema.partial();

module.exports = { createTechnologySchema, updateTechnologySchema };
