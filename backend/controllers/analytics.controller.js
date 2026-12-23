const AnalyticsEvent = require('../models/AnalyticsEvent');
const Project = require('../models/Project');
const FreelancingPlatform = require('../models/FreelancingPlatform');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { getClientIp, hashIpAddress, getDeviceCategory } = require('../utils/privacy');

const trackEvent = asyncHandler(async (req, res) => {
  const { eventType, path, projectId, platformId, referrer } = req.body;
  const monthKey = new Date().toISOString().slice(0, 7);

  const event = await AnalyticsEvent.create({
    eventType,
    path,
    projectId: projectId || null,
    platformId: platformId || null,
    referrer: referrer || String(req.headers.referer || '').slice(0, 500),
    visitorHash: hashIpAddress(getClientIp(req)),
    deviceCategory: getDeviceCategory(req.headers['user-agent']),
    monthKey,
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: 'Analytics event recorded',
    data: { id: event._id, eventType: event.eventType, monthKey: event.monthKey },
  });
});

const getAnalyticsOverview = asyncHandler(async (req, res) => {
  const [
    totalPageViews,
    totalProjectViews,
    totalPlatformClicks,
    uniqueVisitorsAgg,
    topPages,
    deviceBreakdown,
  ] = await Promise.all([
    AnalyticsEvent.countDocuments({ eventType: 'page_view' }),
    AnalyticsEvent.countDocuments({ eventType: 'project_view' }),
    AnalyticsEvent.countDocuments({ eventType: 'platform_click' }),
    AnalyticsEvent.aggregate([
      { $group: { _id: '$visitorHash' } },
      { $count: 'uniqueVisitors' },
    ]),
    AnalyticsEvent.aggregate([
      { $match: { eventType: 'page_view' } },
      { $group: { _id: '$path', views: { $sum: 1 } } },
      { $sort: { views: -1 } },
      { $limit: 10 },
    ]),
    AnalyticsEvent.aggregate([
      { $group: { _id: '$deviceCategory', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
  ]);

  return sendSuccess(res, {
    message: 'Analytics overview fetched successfully',
    data: {
      totals: {
        pageViews: totalPageViews,
        projectViews: totalProjectViews,
        platformClicks: totalPlatformClicks,
        uniqueVisitors: uniqueVisitorsAgg[0]?.uniqueVisitors || 0,
      },
      topPages: topPages.map((p) => ({ path: p._id, views: p.views })),
      devices: deviceBreakdown.map((d) => ({ device: d._id, count: d.count })),
    },
  });
});

const getMonthlyAnalytics = asyncHandler(async (req, res) => {
  const months = Math.min(24, Math.max(1, parseInt(req.query.months, 10) || 12));
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - (months - 1));
  startDate.setDate(1);
  startDate.setHours(0, 0, 0, 0);

  const stats = await AnalyticsEvent.aggregate([
    { $match: { createdAt: { $gte: startDate } } },
    {
      $group: {
        _id: { monthKey: '$monthKey', eventType: '$eventType' },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.monthKey': 1 } },
  ]);

  const byMonth = {};
  for (const row of stats) {
    const { monthKey, eventType } = row._id;
    if (!byMonth[monthKey]) {
      byMonth[monthKey] = {
        month: monthKey,
        page_view: 0,
        project_view: 0,
        platform_click: 0,
      };
    }
    byMonth[monthKey][eventType] = row.count;
  }

  return sendSuccess(res, {
    message: 'Monthly analytics fetched successfully',
    data: Object.values(byMonth),
  });
});

const getProjectAnalytics = asyncHandler(async (req, res) => {
  const projects = await Project.find()
    .select('title slug category views status isFeatured')
    .sort('-views')
    .limit(25)
    .lean();

  return sendSuccess(res, {
    message: 'Project analytics fetched successfully',
    data: projects,
  });
});

const getPlatformAnalytics = asyncHandler(async (req, res) => {
  const platforms = await FreelancingPlatform.find()
    .select('name platformType clickCount lastClickedAt isActive')
    .sort('-clickCount')
    .lean();

  return sendSuccess(res, {
    message: 'Platform click analytics fetched successfully',
    data: platforms,
  });
});

module.exports = {
  trackEvent,
  getAnalyticsOverview,
  getMonthlyAnalytics,
  getProjectAnalytics,
  getPlatformAnalytics,
};
