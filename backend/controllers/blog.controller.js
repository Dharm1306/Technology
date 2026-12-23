const Blog = require('../models/Blog');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { createCrudController } = require('../utils/crudFactory');

const baseCrud = createCrudController({
  Model: Blog,
  moduleName: 'blogs',
  resourceLabel: 'Blog post',
  searchFields: ['title', 'excerpt', 'content', 'category', 'tags'],
  allowedFilters: ['category', 'status'],
  defaultSort: '-publishedAt -createdAt',
  slugSourceField: 'title',
  publicFilter: { status: 'published' },
  summaryField: 'title',
  beforeCreate: async (payload) => {
    if (payload.status === 'published' && !payload.publishedAt) {
      payload.publishedAt = new Date();
    }
  },
  beforeUpdate: async (payload, existing) => {
    if (
      payload.status === 'published' &&
      !existing.publishedAt &&
      !payload.publishedAt
    ) {
      payload.publishedAt = new Date();
    }
  },
});

const getPublicBlogBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(slug);
  const query = isObjectId
    ? { _id: slug, status: 'published' }
    : { slug: slug.toLowerCase(), status: 'published' };

  const blog = await Blog.findOneAndUpdate(
    query,
    { $inc: { views: 1 } },
    { new: true }
  ).lean();

  if (!blog) {
    throw new AppError('Blog post not found', 404, 'NOT_FOUND');
  }

  return sendSuccess(res, {
    message: 'Blog post fetched successfully',
    data: blog,
  });
});

module.exports = {
  ...baseCrud,
  getPublicBySlugOrId: getPublicBlogBySlug,
};
