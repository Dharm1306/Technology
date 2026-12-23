const { z } = require('zod');

const createStatisticSchema = z.object({
  label: z.string().trim().min(2).max(100),
  value: z.number().min(0),
  suffix: z.string().trim().max(15).optional().default(''),
  prefix: z.string().trim().max(15).optional().default(''),
  icon: z.string().trim().max(80).optional().default(''),
  description: z.string().trim().max(250).optional().default(''),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updateStatisticSchema = createStatisticSchema.partial();

module.exports = { createStatisticSchema, updateStatisticSchema };
