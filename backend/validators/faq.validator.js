const { z } = require('zod');

const createFaqSchema = z.object({
  question: z.string().trim().min(5).max(400),
  answer: z.string().trim().min(5).max(3000),
  category: z.string().trim().max(100).optional().default('General'),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updateFaqSchema = createFaqSchema.partial();

module.exports = { createFaqSchema, updateFaqSchema };
