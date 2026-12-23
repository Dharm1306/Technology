const Project = require('../models/Project');
const Service = require('../models/Service');
const Inquiry = require('../models/Inquiry');
const FreelancingPlatform = require('../models/FreelancingPlatform');
const ActivityLog = require('../models/ActivityLog');
const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const getDashboardOverview = asyncHandler(async (req, res) => {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
  sixMonthsAgo.setDate(1);
  sixMonthsAgo.setHours(0, 0, 0, 0);

  const [
    totalProjects,
    publishedProjects,
    featuredProjects,
    totalServices,
    activeServices,
    totalInquiries,
    unreadInquiries,
    unreadNotifications,
    monthlyInquiries,
    platformClicksAgg,
    platformBreakdown,
    recentActivities,
  ] = await Promise.all([
    Project.countDocuments(),
    Project.countDocuments({ status: 'published' }),
    Project.countDocuments({ isFeatured: true, status: 'published' }),
    Service.countDocuments(),
    Service.countDocuments({ isActive: true }),
    Inquiry.countDocuments(),
    Inquiry.countDocuments({ isRead: false }),
    Notification.countDocuments({ isRead: false }),
    Inquiry.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]),
    FreelancingPlatform.aggregate([
      {
        $group: {
          _id: null,
          totalClicks: { $sum: '$clickCount' },
        },
      },
    ]),
    FreelancingPlatform.find()
      .select('name platformType clickCount isActive lastClickedAt')
      .sort('-clickCount')
      .lean(),
    ActivityLog.find()
      .populate('admin', 'name email role')
      .sort('-createdAt')
      .limit(15)
      .lean(),
  ]);

  const totalPlatformClicks = platformClicksAgg[0]?.totalClicks || 0;

  return sendSuccess(res, {
    message: 'Dashboard overview fetched successfully',
    data: {
      counts: {
        totalProjects,
        publishedProjects,
        featuredProjects,
        totalServices,
        activeServices,
        totalClientInquiries: totalInquiries,
        unreadInquiries,
        unreadNotifications,
        totalFreelancingPlatformClicks: totalPlatformClicks,
      },
      monthlyInquiryStats: monthlyInquiries.map((item) => ({
        month: `${item._id.year}-${String(item._id.month).padStart(2, '0')}`,
        count: item.count,
      })),
      freelancingPlatforms: platformBreakdown,
      recentActivities,
    },
  });
});

module.exports = { getDashboardOverview };
