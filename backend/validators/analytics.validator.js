const { z } = require('zod');
const { ANALYTICS_EVENT_TYPES } = require('../config/constants');
const { objectIdSchema } = require('../middleware/validate');

const trackAnalyticsSchema = z.object({
  eventType: z.enum(ANALYTICS_EVENT_TYPES).default('page_view'),
  path: z.string().trim().min(1).max(300).default('/'),
  projectId: objectIdSchema.optional().nullable(),
  platformId: objectIdSchema.optional().nullable(),
  referrer: z.string().trim().max(500).optional().default(''),
});

module.exports = { trackAnalyticsSchema };
