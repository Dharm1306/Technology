const { z } = require('zod');

const updateMediaSchema = z.object({
  altText: z.string().trim().max(250).optional(),
  tags: z.array(z.string().trim().min(1)).optional(),
});

module.exports = { updateMediaSchema };
