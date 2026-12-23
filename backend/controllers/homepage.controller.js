const Company = require('../models/Company');
const Navigation = require('../models/Navigation');
const HeroSection = require('../models/HeroSection');
const AboutSection = require('../models/AboutSection');
const Statistic = require('../models/Statistic');
const Service = require('../models/Service');
const Project = require('../models/Project');
const Technology = require('../models/Technology');
const ProcessStep = require('../models/ProcessStep');
const Benefit = require('../models/Benefit');
const FreelancingPlatform = require('../models/FreelancingPlatform');
const Testimonial = require('../models/Testimonial');
const Blog = require('../models/Blog');
const PricingPackage = require('../models/PricingPackage');
const FAQ = require('../models/FAQ');
const SocialLink = require('../models/SocialLink');
const Footer = require('../models/Footer');
const HomepageSection = require('../models/HomepageSection');
const SEO = require('../models/SEO');
const LegalPage = require('../models/LegalPage');
const WebsiteSettings = require('../models/WebsiteSettings');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const getHomepage = asyncHandler(async (req, res) => {
  const [
    company,
    navigation,
    hero,
    about,
    statistics,
    services,
    featuredProjects,
    technologies,
    processSteps,
    benefits,
    platforms,
    testimonials,
    blogs,
    pricing,
    faqs,
    socialLinks,
    footer,
    sections,
    seo,
    settings,
  ] = await Promise.all([
    Company.findOne({ singletonKey: 'default' }).lean(),
    Navigation.find({ isVisible: true }).sort('displayOrder createdAt').lean(),
    HeroSection.findOne({ isActive: true }).sort('displayOrder -createdAt').lean(),
    AboutSection.findOne({ singletonKey: 'default', isActive: true }).lean(),
    Statistic.find({ isActive: true }).sort('displayOrder createdAt').lean(),
    Service.find({ isActive: true }).sort('displayOrder -createdAt').lean(),
    Project.find({ status: 'published', isFeatured: true })
      .sort('displayOrder -createdAt')
      .limit(12)
      .lean(),
    Technology.find({ isActive: true }).sort('displayOrder name').lean(),
    ProcessStep.find({ isActive: true }).sort('displayOrder stepNumber').lean(),
    Benefit.find({ isActive: true }).sort('displayOrder createdAt').lean(),
    FreelancingPlatform.find({ isActive: true }).sort('displayOrder name').lean(),
    Testimonial.find({ approvalStatus: 'approved', isActive: { $ne: false } })
      .sort('displayOrder -createdAt')
      .lean(),
    Blog.find({ status: 'published' })
      .sort('-publishedAt -createdAt')
      .limit(6)
      .lean(),
    PricingPackage.find({ isActive: true }).sort('displayOrder price').lean(),
    FAQ.find({ isActive: true }).sort('displayOrder -createdAt').lean(),
    SocialLink.find({ isActive: true }).sort('displayOrder platform').lean(),
    Footer.findOne({ singletonKey: 'default' }).lean(),
    HomepageSection.find({ isVisible: true, status: 'published' })
      .sort('displayOrder sectionKey')
      .lean(),
    SEO.findOne({ pageKey: 'home', isActive: true }).lean(),
    WebsiteSettings.findOne({ singletonKey: 'default' }).lean(),
  ]);

  const safeCompany = company
    ? {
        ...company,
        socialLinks: (company.socialLinks || []).filter(
          (s) => s.isActive !== false
        ),
      }
    : null;

  const safeSettings = settings
    ? {
        siteTitle: settings.siteTitle || '',
        maintenanceMode: {
          enabled: settings.maintenanceMode?.enabled || false,
          message: settings.maintenanceMode?.message || '',
        },
        defaultLanguage: settings.defaultLanguage || 'en',
        timezone: settings.timezone || 'UTC',
        currency: settings.currency || 'USD',
        theme: settings.theme || null,
        preloaderEnabled: settings.preloaderEnabled !== false,
        customCursorEnabled: settings.customCursorEnabled !== false,
        socialLinks: (settings.socialLinks || []).filter(
          (s) => s.isActive !== false
        ),
      }
    : null;

  return sendSuccess(res, {
    message: 'Homepage payload fetched successfully',
    data: {
      company: safeCompany,
      navigation,
      hero: hero || null,
      about: about || null,
      statistics,
      services,
      featuredProjects,
      technologies,
      processSteps,
      benefits,
      platforms,
      testimonials,
      blogs,
      pricing,
      faqs,
      socialLinks,
      footer: footer || null,
      sections,
      seo: seo || null,
      settings: safeSettings,
    },
  });
});

const getSitemapXml = asyncHandler(async (req, res) => {
  const [company, services, projects, blogs, legalPages] = await Promise.all([
    Company.findOne({ singletonKey: 'default' }).select('contact.websiteUrl').lean(),
    Service.find({ isActive: true }).select('slug updatedAt').lean(),
    Project.find({ status: 'published' }).select('slug updatedAt').lean(),
    Blog.find({ status: 'published' }).select('slug updatedAt').lean(),
    LegalPage.find({ isPublished: true }).select('slug updatedAt').lean(),
  ]);

  const baseUrl = (
    company?.contact?.websiteUrl ||
    req.headers.origin ||
    `${req.protocol}://${req.get('host')}`
  ).replace(/\/+$/, '');

  const staticPaths = [
    '/',
    '/about',
    '/services',
    '/projects',
    '/technologies',
    '/work-with-us',
    '/pricing',
    '/blog',
    '/contact',
  ];

  const entries = [
    ...staticPaths.map((p) => ({
      loc: `${baseUrl}${p}`,
      lastmod: new Date().toISOString().slice(0, 10),
    })),
    ...services.map((s) => ({
      loc: `${baseUrl}/services/${s.slug}`,
      lastmod: (s.updatedAt || new Date()).toISOString().slice(0, 10),
    })),
    ...projects.map((p) => ({
      loc: `${baseUrl}/projects/${p.slug}`,
      lastmod: (p.updatedAt || new Date()).toISOString().slice(0, 10),
    })),
    ...blogs.map((b) => ({
      loc: `${baseUrl}/blog/${b.slug}`,
      lastmod: (b.updatedAt || new Date()).toISOString().slice(0, 10),
    })),
    ...legalPages.map((l) => ({
      loc: `${baseUrl}/${l.slug}`,
      lastmod: (l.updatedAt || new Date()).toISOString().slice(0, 10),
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) =>
      `  <url><loc>${entry.loc}</loc><lastmod>${entry.lastmod}</lastmod></url>`
  )
  .join('\n')}
</urlset>`;

  res.set('Content-Type', 'application/xml');
  return res.status(200).send(xml);
});

module.exports = {
  getHomepage,
  getSitemapXml,
};
