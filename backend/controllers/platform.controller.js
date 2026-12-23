const FreelancingPlatform = require('../models/FreelancingPlatform');
const AnalyticsEvent = require('../models/AnalyticsEvent');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { createCrudController } = require('../utils/crudFactory');
const { getClientIp, hashIpAddress, getDeviceCategory } = require('../utils/privacy');

const baseCrud = createCrudController({
  Model: FreelancingPlatform,
  moduleName: 'platforms',
  resourceLabel: 'Freelancing platform',
  searchFields: ['name', 'platformType', 'description'],
  allowedFilters: ['platformType'],
  booleanFilters: ['isActive'],
  defaultSort: 'displayOrder name',
  publicFilter: { isActive: true },
  summaryField: 'name',
});

const trackPlatformClick = asyncHandler(async (req, res) => {
  const platform = await FreelancingPlatform.findOneAndUpdate(
    { _id: req.params.id, isActive: true },
    {
      $inc: { clickCount: 1 },
      $set: { lastClickedAt: new Date() },
    },
    { new: true }
  ).lean();

  if (!platform) {
    throw new AppError(
      'Active freelancing platform not found',
      404,
      'NOT_FOUND'
    );
  }

  const monthKey = new Date().toISOString().slice(0, 7);
  await AnalyticsEvent.create({
    eventType: 'platform_click',
    path: `/platforms/${platform.platformType}`,
    platformId: platform._id,
    referrer: String(req.headers.referer || '').slice(0, 500),
    visitorHash: hashIpAddress(getClientIp(req)),
    deviceCategory: getDeviceCategory(req.headers['user-agent']),
    monthKey,
  });

  return sendSuccess(res, {
    message: 'Platform click recorded',
    data: {
      id: platform._id,
      name: platform.name,
      profileUrl: platform.profileUrl,
      clickCount: platform.clickCount,
    },
  });
});

module.exports = {
  ...baseCrud,
  trackPlatformClick,
};
