const express = require('express');
const { validate, validateObjectId } = require('../middleware/validate');
const {
  inquiryLimiter,
  analyticsLimiter,
} = require('../middleware/rateLimiter');
const { checkMaintenanceMode } = require('../middleware/maintenance');

const companyController = require('../controllers/company.controller');
const homepageController = require('../controllers/homepage.controller');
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
const analyticsController = require('../controllers/analytics.controller');
const seoController = require('../controllers/seo.controller');
const legalController = require('../controllers/legal.controller');
const footerController = require('../controllers/footer.controller');
const socialLinkController = require('../controllers/socialLink.controller');
const sectionController = require('../controllers/section.controller');
const settingsController = require('../controllers/settings.controller');

const { createInquirySchema } = require('../validators/inquiry.validator');
const {
  publicTestimonialSchema,
} = require('../validators/testimonial.validator');
const { trackAnalyticsSchema } = require('../validators/analytics.validator');

const router = express.Router();

// Enforce maintenance mode on public website endpoints when enabled
router.use(checkMaintenanceMode);

// Combined Homepage & Navigation
router.get('/homepage', homepageController.getHomepage);
router.get('/navigation', navigationController.listPublic);

// Company & Settings
router.get('/company', companyController.getPublicCompany);
router.get('/settings', settingsController.getPublicSettings);

// Hero & About & Statistics & Process & Benefits
router.get('/hero', heroController.listPublic);
router.get('/about', aboutController.getPublicAbout);
router.get('/statistics', statisticController.listPublic);
router.get('/process', processController.listPublic);
router.get('/benefits', benefitController.listPublic);
router.get('/sections', sectionController.listPublic);
router.get('/footer', footerController.getPublicFooter);
router.get('/social-links', socialLinkController.listPublic);

// Projects
router.get('/projects', projectController.listPublic);
router.get('/projects/:slug', projectController.getPublicBySlugOrId);

// Services
router.get('/services', serviceController.listPublic);
router.get('/services/:identifier', serviceController.getPublicBySlugOrId);

// Technologies
router.get('/technologies', technologyController.listPublic);

// Client Inquiries (Public submission only - inquiries remain private)
router.post(
  '/inquiries',
  inquiryLimiter,
  validate({ body: createInquirySchema }),
  inquiryController.submitInquiry
);

// Freelancing Platforms
router.get('/platforms', platformController.listPublic);
router.post(
  '/platforms/:id/click',
  analyticsLimiter,
  validateObjectId('id'),
  platformController.trackPlatformClick
);

// Testimonials
router.get('/testimonials', testimonialController.listPublic);
router.post(
  '/testimonials',
  inquiryLimiter,
  validate({ body: publicTestimonialSchema }),
  testimonialController.submitPublicTestimonial
);

// Team
router.get('/team', teamController.listPublic);

// Blogs
router.get('/blogs', blogController.listPublic);
router.get('/blogs/:slug', blogController.getPublicBySlugOrId);

// FAQs
router.get('/faqs', faqController.listPublic);

// Pricing Packages
router.get('/pricing', pricingController.listPublic);

// Analytics Event Collection
router.post(
  '/analytics/track',
  analyticsLimiter,
  validate({ body: trackAnalyticsSchema }),
  analyticsController.trackEvent
);

// SEO Metadata
router.get('/seo', seoController.listPublic);
router.get('/seo/:pageKey', seoController.getPublicSeoByPageKey);

// Legal Pages
router.get('/legal', legalController.listPublic);
router.get('/legal/:identifier', legalController.getPublicBySlugOrId);

module.exports = router;
