const { z } = require('zod');

const createBenefitSchema = z.object({
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().max(600).optional().default(''),
  icon: z.string().trim().max(80).optional().default(''),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updateBenefitSchema = createBenefitSchema.partial();

module.exports = { createBenefitSchema, updateBenefitSchema };
