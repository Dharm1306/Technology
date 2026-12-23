const { z } = require('zod');

const createProcessStepSchema = z.object({
  stepNumber: z.string().trim().min(1).max(10),
  title: z.string().trim().min(2).max(100),
  description: z.string().trim().min(3).max(1000),
  icon: z.string().trim().max(80).optional().default(''),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updateProcessStepSchema = createProcessStepSchema.partial();

module.exports = { createProcessStepSchema, updateProcessStepSchema };
