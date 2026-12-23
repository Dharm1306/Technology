const express = require('express');
const { protectAdmin, requirePermission } = require('../middleware/auth');
const { validate, validateObjectId } = require('../middleware/validate');
const {
  uploadSingleImage,
  uploadMultipleImages,
} = require('../middleware/upload');

const authRoutes = require('./auth.routes');
const dashboardController = require('../controllers/dashboard.controller');
const companyController = require('../controllers/company.controller');
const navigationController = require('../controllers/navigation.controller');
const heroController = require('../controllers/hero.controller');
const aboutController = require('../controllers/about.controller');
const statisticController = require('../controllers/statistic.controller');
const projectController = require('../controllers/project.controller');
const serviceController = require('../controllers/service.controller');
const technologyController = require('../controllers/technology.controller');
const processController = require('../controllers/process.controller');
const benefitController = require('../controllers/benefit.controller');
const inquiryController = require('../controllers/inquiry.controller');
const platformController = require('../controllers/platform.controller');
const testimonialController = require('../controllers/testimonial.controller');
const teamController = require('../controllers/team.controller');
const blogController = require('../controllers/blog.controller');
const faqController = require('../controllers/faq.controller');
const pricingController = require('../controllers/pricing.controller');
const mediaController = require('../controllers/media.controller');
const analyticsController = require('../controllers/analytics.controller');
const notificationController = require('../controllers/notification.controller');
const seoController = require('../controllers/seo.controller');
const legalController = require('../controllers/legal.controller');
const footerController = require('../controllers/footer.controller');
const socialLinkController = require('../controllers/socialLink.controller');
const sectionController = require('../controllers/section.controller');
const activityLogController = require('../controllers/activityLog.controller');
const settingsController = require('../controllers/settings.controller');

const { upsertCompanySchema } = require('../validators/company.validator');
const {
  createNavigationSchema,
  updateNavigationSchema,
} = require('../validators/navigation.validator');
const {
  createHeroSchema,
  updateHeroSchema,
} = require('../validators/hero.validator');
const { upsertAboutSchema } = require('../validators/about.validator');
const {
  createStatisticSchema,
  updateStatisticSchema,
} = require('../validators/statistic.validator');
const {
  createProcessStepSchema,
  updateProcessStepSchema,
} = require('../validators/process.validator');
const {
  createBenefitSchema,
  updateBenefitSchema,
} = require('../validators/benefit.validator');
const { upsertFooterSchema } = require('../validators/footer.validator');
const {
  createSocialLinkSchema,
  updateSocialLinkSchema,
} = require('../validators/socialLink.validator');
const {
  createSectionSchema,
  updateSectionSchema,
} = require('../validators/section.validator');
const {
  createProjectSchema,
  updateProjectSchema,
} = require('../validators/project.validator');
const {
  createServiceSchema,
  updateServiceSchema,
} = require('../validators/service.validator');
const {
  createTechnologySchema,
  updateTechnologySchema,
} = require('../validators/technology.validator');
const {
  updateInquirySchema,
  replyInquirySchema,
  retryInquiryEmailSchema,
} = require('../validators/inquiry.validator');
const {
  createPlatformSchema,
  updatePlatformSchema,
} = require('../validators/platform.validator');
const {
  createTestimonialSchema,
  updateTestimonialSchema,
} = require('../validators/testimonial.validator');
const {
  createTeamSchema,
  updateTeamSchema,
} = require('../validators/team.validator');
const {
  createBlogSchema,
  updateBlogSchema,
} = require('../validators/blog.validator');
const {
  createFaqSchema,
  updateFaqSchema,
} = require('../validators/faq.validator');
const {
  createPricingSchema,
  updatePricingSchema,
} = require('../validators/pricing.validator');
const { updateMediaSchema } = require('../validators/media.validator');
const {
  upsertSeoSchema,
  updateSeoSchema,
} = require('../validators/seo.validator');
const {
  createLegalSchema,
  updateLegalSchema,
} = require('../validators/legal.validator');
const { updateSettingsSchema } = require('../validators/settings.validator');

const router = express.Router();

// Auth endpoints manage their own login/protect middlewares
router.use('/auth', authRoutes);

// All routes below require authenticated admin
router.use(protectAdmin);

const mountCrudResource = (
  basePath,
  { permission, controller, createSchema, updateSchema }
) => {
  const perm = requirePermission(permission);
  router.get(basePath, perm, controller.listAdmin);
  router.post(
    basePath,
    perm,
    validate({ body: createSchema }),
    controller.createAdmin
  );
  router.get(
    `${basePath}/:id`,
    perm,
    validateObjectId('id'),
    controller.getAdminById
  );
  router.patch(
    `${basePath}/:id`,
    perm,
    validateObjectId('id'),
    validate({ body: updateSchema }),
    controller.updateAdmin
  );
  router.delete(
    `${basePath}/:id`,
    perm,
    validateObjectId('id'),
    controller.deleteAdmin
  );
};

// Dashboard
router.get(
  '/dashboard',
  requirePermission('dashboard:read'),
  dashboardController.getDashboardOverview
);

// Company Info (Singleton)
router.get(
  '/company',
  requirePermission('company:manage'),
  companyController.getAdminCompany
);
router.put(
  '/company',
  requirePermission('company:manage'),
  validate({ body: upsertCompanySchema }),
  companyController.upsertCompany
);

// Standard CRUD Resources
mountCrudResource('/hero', {
  permission: 'hero:manage',
  controller: heroController,
  createSchema: createHeroSchema,
  updateSchema: updateHeroSchema,
});

mountCrudResource('/projects', {
  permission: 'projects:manage',
  controller: projectController,
  createSchema: createProjectSchema,
  updateSchema: updateProjectSchema,
});

mountCrudResource('/services', {
  permission: 'services:manage',
  controller: serviceController,
  createSchema: createServiceSchema,
  updateSchema: updateServiceSchema,
});

mountCrudResource('/technologies', {
  permission: 'technologies:manage',
  controller: technologyController,
  createSchema: createTechnologySchema,
  updateSchema: updateTechnologySchema,
});

mountCrudResource('/platforms', {
  permission: 'platforms:manage',
  controller: platformController,
  createSchema: createPlatformSchema,
  updateSchema: updatePlatformSchema,
});

mountCrudResource('/testimonials', {
  permission: 'testimonials:manage',
  controller: testimonialController,
  createSchema: createTestimonialSchema,
  updateSchema: updateTestimonialSchema,
});

mountCrudResource('/team', {
  permission: 'team:manage',
  controller: teamController,
  createSchema: createTeamSchema,
  updateSchema: updateTeamSchema,
});

mountCrudResource('/blogs', {
  permission: 'blogs:manage',
  controller: blogController,
  createSchema: createBlogSchema,
  updateSchema: updateBlogSchema,
});

mountCrudResource('/faqs', {
  permission: 'faqs:manage',
  controller: faqController,
  createSchema: createFaqSchema,
  updateSchema: updateFaqSchema,
});

mountCrudResource('/pricing', {
  permission: 'pricing:manage',
  controller: pricingController,
  createSchema: createPricingSchema,
  updateSchema: updatePricingSchema,
});

mountCrudResource('/seo', {
  permission: 'seo:manage',
  controller: seoController,
  createSchema: upsertSeoSchema,
  updateSchema: updateSeoSchema,
});

mountCrudResource('/legal', {
  permission: 'legal:manage',
  controller: legalController,
  createSchema: createLegalSchema,
  updateSchema: updateLegalSchema,
});

// New CMS modules: Navigation, About, Statistics, Process, Benefits, Footer, Social Links, Homepage Sections
mountCrudResource('/navigation', {
  permission: 'navigation:manage',
  controller: navigationController,
  createSchema: createNavigationSchema,
  updateSchema: updateNavigationSchema,
});

router.get(
  '/about',
  requirePermission('about:manage'),
  aboutController.getAdminAbout
);
router.put(
  '/about',
  requirePermission('about:manage'),
  validate({ body: upsertAboutSchema }),
  aboutController.upsertAbout
);

mountCrudResource('/statistics', {
  permission: 'statistics:manage',
  controller: statisticController,
  createSchema: createStatisticSchema,
  updateSchema: updateStatisticSchema,
});

mountCrudResource('/process', {
  permission: 'process:manage',
  controller: processController,
  createSchema: createProcessStepSchema,
  updateSchema: updateProcessStepSchema,
});

mountCrudResource('/benefits', {
  permission: 'benefits:manage',
  controller: benefitController,
  createSchema: createBenefitSchema,
  updateSchema: updateBenefitSchema,
});

router.get(
  '/footer',
  requirePermission('footer:manage'),
  footerController.getAdminFooter
);
router.put(
  '/footer',
  requirePermission('footer:manage'),
  validate({ body: upsertFooterSchema }),
  footerController.upsertFooter
);

mountCrudResource('/social-links', {
  permission: 'social_links:manage',
  controller: socialLinkController,
  createSchema: createSocialLinkSchema,
  updateSchema: updateSocialLinkSchema,
});

mountCrudResource('/sections', {
  permission: 'sections:manage',
  controller: sectionController,
  createSchema: createSectionSchema,
  updateSchema: updateSectionSchema,
});

// Client Inquiries & Email Delivery Logs
router.get(
  '/inquiries',
  requirePermission('inquiries:manage'),
  inquiryController.listInquiries
);
router.get(
  '/inquiries/:id',
  requirePermission('inquiries:manage'),
  validateObjectId('id'),
  inquiryController.getInquiryById
);
router.patch(
  '/inquiries/:id',
  requirePermission('inquiries:manage'),
  validateObjectId('id'),
  validate({ body: updateInquirySchema }),
  inquiryController.updateInquiry
);
router.delete(
  '/inquiries/:id',
  requirePermission('inquiries:manage'),
  validateObjectId('id'),
  inquiryController.deleteInquiry
);
router.post(
  '/inquiries/:id/retry-email',
  requirePermission('inquiries:manage'),
  validateObjectId('id'),
  validate({ body: retryInquiryEmailSchema }),
  inquiryController.retryInquiryEmailNotifications
);
router.post(
  '/inquiries/:id/reply',
  requirePermission('inquiries:manage'),
  validateObjectId('id'),
  validate({ body: replyInquirySchema }),
  inquiryController.replyToInquiry
);

router.get(
  '/email-logs',
  requirePermission('emails:manage'),
  inquiryController.listEmailLogs
);
router.post(
  '/email-logs/:id/retry',
  requirePermission('emails:manage'),
  validateObjectId('id'),
  inquiryController.retrySingleEmailLog
);

// Media Library
router.get(
  '/media',
  requirePermission('media:manage'),
  mediaController.listMedia
);
router.get(
  '/media/unused',
  requirePermission('media:manage'),
  mediaController.listUnusedMedia
);
router.post(
  '/media/upload',
  requirePermission('media:manage'),
  uploadSingleImage,
  mediaController.uploadSingle
);
router.post(
  '/media/upload-multiple',
  requirePermission('media:manage'),
  uploadMultipleImages,
  mediaController.uploadMultiple
);
router.patch(
  '/media/:id',
  requirePermission('media:manage'),
  validateObjectId('id'),
  validate({ body: updateMediaSchema }),
  mediaController.updateMediaMetadata
);
router.delete(
  '/media/unused',
  requirePermission('media:manage'),
  mediaController.deleteUnusedMedia
);
router.delete(
  '/media/:id',
  requirePermission('media:manage'),
  validateObjectId('id'),
  mediaController.deleteMediaById
);

// Analytics
router.get(
  '/analytics/overview',
  requirePermission('analytics:read'),
  analyticsController.getAnalyticsOverview
);
router.get(
  '/analytics/monthly',
  requirePermission('analytics:read'),
  analyticsController.getMonthlyAnalytics
);
router.get(
  '/analytics/projects',
  requirePermission('analytics:read'),
  analyticsController.getProjectAnalytics
);
router.get(
  '/analytics/platforms',
  requirePermission('analytics:read'),
  analyticsController.getPlatformAnalytics
);

// Notifications
router.get(
  '/notifications',
  requirePermission('notifications:read'),
  notificationController.listNotifications
);
router.patch(
  '/notifications/read-all',
  requirePermission('notifications:manage'),
  notificationController.markAllNotificationsRead
);
router.patch(
  '/notifications/:id/read',
  requirePermission('notifications:manage'),
  validateObjectId('id'),
  notificationController.markNotificationRead
);
router.delete(
  '/notifications/:id',
  requirePermission('notifications:manage'),
  validateObjectId('id'),
  notificationController.deleteNotification
);

// Activity Logs (Audit Trail)
router.get(
  '/activity-logs',
  requirePermission('activity_logs:read'),
  activityLogController.listActivityLogs
);

// Website Settings
router.get(
  '/settings',
  requirePermission('settings:read'),
  settingsController.getAdminSettings
);
router.put(
  '/settings',
  requirePermission('settings:manage'),
  validate({ body: updateSettingsSchema }),
  settingsController.updateSettings
);

module.exports = router;
