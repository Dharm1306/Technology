const Project = require('../models/Project');
const AnalyticsEvent = require('../models/AnalyticsEvent');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { createCrudController } = require('../utils/crudFactory');
const { getClientIp, hashIpAddress, getDeviceCategory } = require('../utils/privacy');

const baseCrud = createCrudController({
  Model: Project,
  moduleName: 'projects',
  resourceLabel: 'Project',
  searchFields: ['title', 'shortDescription', 'description', 'category', 'technologies'],
  allowedFilters: ['category', 'projectType', 'status'],
  booleanFilters: ['isFeatured'],
  defaultSort: 'displayOrder -createdAt',
  slugSourceField: 'title',
  publicFilter: { status: 'published' },
  summaryField: 'title',
});

const getPublicProjectBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(slug);
  const query = isObjectId
    ? { _id: slug, status: 'published' }
    : { slug: slug.toLowerCase(), status: 'published' };

  const project = await Project.findOneAndUpdate(
    query,
    { $inc: { views: 1 } },
    { new: true }
  ).lean();

  if (!project) {
    throw new AppError('Project not found', 404, 'NOT_FOUND');
  }

  // Record privacy-conscious project view event asynchronously
  const monthKey = new Date().toISOString().slice(0, 7);
  AnalyticsEvent.create({
    eventType: 'project_view',
    path: `/projects/${project.slug}`,
    projectId: project._id,
    referrer: String(req.headers.referer || '').slice(0, 500),
    visitorHash: hashIpAddress(getClientIp(req)),
    deviceCategory: getDeviceCategory(req.headers['user-agent']),
    monthKey,
  }).catch(() => {});

  return sendSuccess(res, {
    message: 'Project fetched successfully',
    data: project,
  });
});

module.exports = {
  ...baseCrud,
  getPublicBySlugOrId: getPublicProjectBySlug,
};
