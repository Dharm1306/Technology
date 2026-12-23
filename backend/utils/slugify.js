/**
 * Convert arbitrary text into a URL-safe kebab-case slug.
 * @param {string} text
 * @returns {string}
 */
const slugify = (text) => {
  if (!text || typeof text !== 'string') return '';
  return text
    .toLowerCase()
    .trim()
    .replace(/['"`]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
};

/**
 * Generate a unique slug for a Mongoose model by appending an incremental suffix when needed.
 */
const ensureUniqueSlug = async (Model, rawText, excludeId = null) => {
  const baseSlug = slugify(rawText) || `item-${Date.now()}`;
  let candidate = baseSlug;
  let counter = 1;

  // Loop until an unused slug is found
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const query = { slug: candidate };
    if (excludeId) {
      query._id = { $ne: excludeId };
    }
    const existing = await Model.exists(query);
    if (!existing) {
      return candidate;
    }
    counter += 1;
    candidate = `${baseSlug}-${counter}`;
  }
};

module.exports = {
  slugify,
  ensureUniqueSlug,
};
