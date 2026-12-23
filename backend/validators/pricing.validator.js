const { z } = require('zod');

const createPricingSchema = z.object({
  packageName: z.string().trim().min(2).max(120),
  service: z.string().trim().max(150).optional().default(''),
  description: z.string().trim().max(500).optional().default(''),
  price: z.number().min(0),
  currency: z.string().trim().min(3).max(5).optional().default('USD'),
  billingCycle: z.string().trim().max(50).optional().default('one-time'),
  features: z.array(z.string().trim().min(1)).optional().default([]),
  deliveryTime: z.string().trim().min(1).max(100),
  revisions: z.string().trim().max(100).optional().default('Unlimited'),
  isPopular: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().int().min(0).optional().default(0),
});

const updatePricingSchema = createPricingSchema.partial();

module.exports = { createPricingSchema, updatePricingSchema };
