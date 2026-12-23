const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const { connectDatabase, disconnectDatabase } = require('../config/db');
const Company = require('../models/Company');
const WebsiteSettings = require('../models/WebsiteSettings');
const Navigation = require('../models/Navigation');
const HeroSection = require('../models/HeroSection');
const AboutSection = require('../models/AboutSection');
const Service = require('../models/Service');
const Technology = require('../models/Technology');
const ProcessStep = require('../models/ProcessStep');
const Benefit = require('../models/Benefit');
const PricingPackage = require('../models/PricingPackage');
const FAQ = require('../models/FAQ');
const Footer = require('../models/Footer');
const HomepageSection = require('../models/HomepageSection');
const SEO = require('../models/SEO');
const LegalPage = require('../models/LegalPage');

/**
 * Idempotent seed script: inserts initial editable agency content ONLY when missing.
 * Never overwrites existing admin changes.
 * Does NOT invent client testimonials, statistics, fake profile URLs, or published example projects.
 */
const seedInitialData = async () => {
  await connectDatabase();

  // 1. Company (singleton)
  await Company.findOneAndUpdate(
    { singletonKey: 'default' },
    {
      $setOnInsert: {
        singletonKey: 'default',
        companyName: 'ANJORA TECHNOLOGIES',
        tagline: 'Engineering Digital Experiences',
        aboutCompany:
          'ANJORA TECHNOLOGIES is a software development and digital technology agency serving startups, small businesses, entrepreneurs, and international clients with modern web, mobile, and custom software solutions.',
        mission:
          'Engineer dependable, scalable, and thoughtfully designed digital products that solve real business problems.',
        vision:
          'Become a trusted long-term technology partner for ambitious companies building software worldwide.',
        contact: {
          email: process.env.ADMIN_NOTIFICATION_EMAIL || '',
          phone: '',
          whatsapp: '',
          websiteUrl: process.env.CLIENT_URL || '',
        },
      },
    },
    { upsert: true, new: true }
  );

  // 2. Website Settings & Theme (singleton)
  await WebsiteSettings.findOneAndUpdate(
    { singletonKey: 'default' },
    {
      $setOnInsert: {
        singletonKey: 'default',
        siteTitle: 'ANJORA TECHNOLOGIES',
        defaultLanguage: 'en',
        timezone: 'Asia/Kolkata',
        currency: 'USD',
        preloaderEnabled: true,
        customCursorEnabled: true,
        theme: {
          primaryBg: '#FFFFFF',
          secondaryBg: '#F8FAFC',
          cardBg: '#FFFFFF',
          primaryText: '#0F172A',
          secondaryText: '#475569',
          primaryAccent: '#2563EB',
          secondaryAccent: '#7C3AED',
          borderColor: '#E2E8F0',
          headingFont: 'Space Grotesk',
          bodyFont: 'Plus Jakarta Sans',
          accentFont: 'JetBrains Mono',
        },
      },
    },
    { upsert: true, new: true }
  );

  // 3. Navigation Menu
  if ((await Navigation.countDocuments()) === 0) {
    await Navigation.insertMany([
      { label: 'Home', url: '/', location: 'both', isVisible: true, displayOrder: 1 },
      { label: 'About', url: '/about', location: 'both', isVisible: true, displayOrder: 2 },
      { label: 'Services', url: '/services', location: 'both', isVisible: true, displayOrder: 3 },
      { label: 'Projects', url: '/projects', location: 'both', isVisible: true, displayOrder: 4 },
      { label: 'Technologies', url: '/technologies', location: 'both', isVisible: true, displayOrder: 5 },
      { label: 'Contact', url: '/contact', location: 'both', isVisible: true, displayOrder: 6 },
      { label: 'Start a Project', url: '/contact', location: 'header', isButton: true, isVisible: true, displayOrder: 7 },
    ]);
  }

  // 4. Hero Section
  if ((await HeroSection.countDocuments()) === 0) {
    await HeroSection.create({
      mainHeading: 'Building Digital Experiences That Matter.',
      highlightedWords: ['Experiences', 'Matter.'],
      subHeading: 'Web platforms, mobile apps, and custom backend systems built for growth.',
      description:
        'We partner with startups and ambitious businesses to design, architect, and ship dependable digital products—from clean React interfaces to production-ready APIs and cloud infrastructure.',
      animatedTexts: [
        'Full Stack Web Development',
        'MERN Stack Applications',
        'React Native Mobile Apps',
        'REST API Architecture',
        'Custom Admin Dashboards',
      ],
      ctaButtons: [
        { label: 'Explore Our Work', url: '/projects', variant: 'primary' },
        { label: 'Start a Project', url: '/contact', variant: 'outline' },
      ],
      availabilityStatus: true,
      availabilityText: 'Available for New Projects',
      animationPreset: 'cinematic',
      isActive: true,
      displayOrder: 1,
    });
  }

  // 5. About Section (singleton)
  await AboutSection.findOneAndUpdate(
    { singletonKey: 'default' },
    {
      $setOnInsert: {
        singletonKey: 'default',
        heading: 'Thoughtful Engineering. Built for Real Business Outcomes.',
        subHeading: 'About ANJORA',
        introduction:
          'We partner with startups, small businesses, entrepreneurs, and software companies to transform ideas into clean, scalable digital products. Every build focuses on performance, maintainability, and thoughtful user experience.',
        mission:
          'Deliver custom web, mobile, and backend systems engineered for long-term reliability and business growth.',
        vision:
          'Build enduring software solutions that combine strong engineering fundamentals with expressive modern interfaces.',
        developmentApproach:
          'Digital products succeed when architecture is built step by step: discovery → planning → design → development → verification → deployment.',
        whyChooseUs:
          'Direct engineering communication, clean modular architectures, responsive design across devices, and complete source-code ownership.',
        coreValues: [
          {
            title: 'Architecture First',
            description: 'Clean modular schemas, validated APIs, and maintainable folder structures built to scale beyond launch day.',
            icon: 'Layers',
          },
          {
            title: 'Interface Craft',
            description: 'Responsive, fast, accessible frontends designed carefully for desktop, tablet, and mobile screens.',
            icon: 'Sparkles',
          },
          {
            title: 'Reliable Delivery',
            description: 'Clear milestones, automated checks, hardened cloud deployment, and full repository ownership.',
            icon: 'ShieldCheck',
          },
        ],
        ctaButton: { label: 'About Us', url: '/about' },
        isActive: true,
      },
    },
    { upsert: true, new: true }
  );

  // 6. Services (all 10 core services)
  const initialServices = [
    {
      name: 'Full Stack Web Development',
      slug: 'full-stack-web-development',
      shortDescription: 'End-to-end web platforms from responsive UI to scalable server logic.',
      description: 'Complete web application development covering frontend interfaces, backend architecture, authentication, databases, and cloud deployment.',
      icon: 'Globe',
      features: ['Responsive frontend architecture', 'Secure backend APIs', 'Database modeling & deployment'],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      startingPrice: 999,
      currency: 'USD',
      deliveryTime: '3-5 weeks',
      displayOrder: 1,
    },
    {
      name: 'MERN Stack Development',
      slug: 'mern-stack-development',
      shortDescription: 'MongoDB, Express.js, React.js, and Node.js production applications.',
      description: 'Modern JavaScript full-stack applications built on the MERN ecosystem with clean MVC backends and dynamic React frontends.',
      icon: 'Layers',
      features: ['Modular MVC backend', 'Dynamic React SPA', 'JWT auth & role permissions'],
      technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      startingPrice: 1099,
      currency: 'USD',
      deliveryTime: '3-6 weeks',
      displayOrder: 2,
    },
    {
      name: 'React Native App Development',
      slug: 'react-native-app-development',
      shortDescription: 'Cross-platform iOS and Android mobile apps from a single codebase.',
      description: 'Smooth, API-driven React Native mobile applications engineered for both iOS and Android platforms with responsive layouts and clean navigation.',
      icon: 'Smartphone',
      features: ['iOS & Android compatibility', 'REST API integration', 'Push notification readiness'],
      technologies: ['React Native', 'JavaScript', 'TypeScript', 'Node.js'],
      startingPrice: 1299,
      currency: 'USD',
      deliveryTime: '4-7 weeks',
      displayOrder: 3,
    },
    {
      name: 'Backend Development',
      slug: 'backend-development',
      shortDescription: 'Secure, modular, and maintainable server-side software.',
      description: 'Reliable server architectures featuring authentication, RBAC, email pipelines, file uploads, rate limiting, and structured error handling.',
      icon: 'Server',
      features: ['Security middleware', 'Email & cloud integrations', 'Centralized error handling'],
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'Cloudinary'],
      startingPrice: 599,
      currency: 'USD',
      deliveryTime: '1-3 weeks',
      displayOrder: 4,
    },
    {
      name: 'API Development',
      slug: 'api-development',
      shortDescription: 'Clean, validated, and well-documented RESTful APIs.',
      description: 'Production REST APIs with Zod validation, pagination, filtering, sorting, JWT security, and automated integration tests.',
      icon: 'Code2',
      features: ['Schema validation', 'Pagination & filtering', 'API documentation & tests'],
      technologies: ['Node.js', 'Express.js', 'MongoDB'],
      startingPrice: 499,
      currency: 'USD',
      deliveryTime: '1-2 weeks',
      displayOrder: 5,
    },
    {
      name: 'E-commerce Development',
      slug: 'ecommerce-development',
      shortDescription: 'Custom online stores, catalogs, checkout flows, and order dashboards.',
      description: 'Conversion-focused e-commerce platforms tailored with product catalogs, carts, inventory management, order workflows, and admin dashboards.',
      icon: 'ShoppingCart',
      features: ['Catalog & cart flows', 'Order management panel', 'Responsive product showcases'],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      startingPrice: 1199,
      currency: 'USD',
      deliveryTime: '3-6 weeks',
      displayOrder: 6,
    },
    {
      name: 'Admin Dashboard Development',
      slug: 'admin-dashboard-development',
      shortDescription: 'Role-protected CMS and operational dashboards with real analytics.',
      description: 'Custom dark/light admin panels enabling non-technical teams to manage website content, inquiries, media, users, and metrics.',
      icon: 'LayoutDashboard',
      features: ['Role-based access control', 'CRUD management views', 'Analytics & audit logs'],
      technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
      startingPrice: 799,
      currency: 'USD',
      deliveryTime: '2-4 weeks',
      displayOrder: 7,
    },
    {
      name: 'UI/UX Design',
      slug: 'ui-ux-design',
      shortDescription: 'Translating Figma designs into responsive, animated interfaces.',
      description: 'Pixel-accurate frontend implementation featuring smooth micro-interactions, accessible navigation, and responsive breakpoint craft.',
      icon: 'Palette',
      features: ['Figma to React conversion', 'Responsive layouts', 'Motion & accessibility'],
      technologies: ['React.js', 'Tailwind CSS', 'Figma'],
      startingPrice: 499,
      currency: 'USD',
      deliveryTime: '1-3 weeks',
      displayOrder: 8,
    },
    {
      name: 'Database Development',
      slug: 'database-development',
      shortDescription: 'Schema design, indexing, aggregation pipelines, and migration support.',
      description: 'Structured MongoDB and relational database design focused on query performance, data integrity, indexing, and backup readiness.',
      icon: 'Database',
      features: ['Schema modeling', 'Indexing & optimization', 'Aggregation analytics'],
      technologies: ['MongoDB', 'Supabase'],
      startingPrice: 399,
      currency: 'USD',
      deliveryTime: '1-2 weeks',
      displayOrder: 9,
    },
    {
      name: 'Website Deployment and Maintenance',
      slug: 'website-deployment-and-maintenance',
      shortDescription: 'Cloud deployment, monitoring setup, updates, and ongoing care.',
      description: 'End-to-end deployment on Vercel, Render, MongoDB Atlas, and Cloudinary along with bug fixes, updates, and feature maintenance.',
      icon: 'Wrench',
      features: ['Vercel & Render setup', 'Environment configuration', 'Ongoing maintenance'],
      technologies: ['Vercel', 'Render', 'Cloudinary', 'GitHub'],
      startingPrice: 299,
      currency: 'USD',
      deliveryTime: 'Ongoing',
      displayOrder: 10,
    },
  ];
  for (const service of initialServices) {
    await Service.updateOne(
      { slug: service.slug },
      { $setOnInsert: { ...service, isActive: true } },
      { upsert: true }
    );
  }

  // 7. Technologies (all 15 core technologies)
  const initialTechnologies = [
    { name: 'React.js', category: 'frontend', description: 'Component-driven UI library for web apps.', displayOrder: 1 },
    { name: 'React Native', category: 'mobile', description: 'Cross-platform mobile apps for iOS and Android.', displayOrder: 2 },
    { name: 'Node.js', category: 'backend', description: 'High-throughput JavaScript server runtime.', displayOrder: 3 },
    { name: 'Express.js', category: 'backend', description: 'Flexible REST API framework for Node.js.', displayOrder: 4 },
    { name: 'MongoDB', category: 'database', description: 'Document database built for modern scale.', displayOrder: 5 },
    { name: 'TypeScript', category: 'frontend', description: 'Typed JavaScript for safer architectures.', displayOrder: 6 },
    { name: 'JavaScript', category: 'frontend', description: 'Core language across web, server, and mobile.', displayOrder: 7 },
    { name: 'Tailwind CSS', category: 'frontend', description: 'Utility-first styling system for rapid precision UI.', displayOrder: 8 },
    { name: 'Supabase', category: 'database', description: 'Open-source Postgres backend platform.', displayOrder: 9 },
    { name: 'Git', category: 'tools', description: 'Distributed source version control.', displayOrder: 10 },
    { name: 'GitHub', category: 'tools', description: 'Code hosting, reviews, and deployment workflows.', displayOrder: 11 },
    { name: 'Figma', category: 'tools', description: 'Interface prototyping and design collaboration.', displayOrder: 12 },
    { name: 'Vercel', category: 'cloud', description: 'Edge deployment for React & Vite frontends.', displayOrder: 13 },
    { name: 'Render', category: 'cloud', description: 'Managed cloud hosting for Node.js APIs.', displayOrder: 14 },
    { name: 'Cloudinary', category: 'cloud', description: 'Cloud media storage, optimization, and CDN.', displayOrder: 15 },
    { name: 'AWS', category: 'cloud', description: 'Scalable cloud compute, storage, and deployment infrastructure.', displayOrder: 16 },
  ];
  for (const tech of initialTechnologies) {
    await Technology.updateOne(
      { name: tech.name },
      { $setOnInsert: { ...tech, isActive: true } },
      { upsert: true }
    );
  }

  // 8. Development Process (7 steps)
  if ((await ProcessStep.countDocuments()) === 0) {
    await ProcessStep.insertMany([
      { stepNumber: '01', title: 'Discovery', description: 'Understanding your goals, target audience, features, and project constraints.', icon: 'Search', displayOrder: 1 },
      { stepNumber: '02', title: 'Planning', description: 'Defining architecture, database schema, milestones, and technical scope.', icon: 'Map', displayOrder: 2 },
      { stepNumber: '03', title: 'Design', description: 'Structuring user flows, responsive layouts, visual direction, and interactive prototypes.', icon: 'PenTool', displayOrder: 3 },
      { stepNumber: '04', title: 'Development', description: 'Engineering clean frontend, backend, database, and mobile codebases.', icon: 'Code2', displayOrder: 4 },
      { stepNumber: '05', title: 'Testing', description: 'Verifying endpoints, UI responsiveness, security rules, and edge cases.', icon: 'ShieldCheck', displayOrder: 5 },
      { stepNumber: '06', title: 'Deployment', description: 'Shipping to Vercel, Render, MongoDB Atlas, and Cloudinary with environment hardening.', icon: 'Rocket', displayOrder: 6 },
      { stepNumber: '07', title: 'Maintenance', description: 'Ongoing monitoring, refinements, updates, and technical support after launch.', icon: 'LifeBuoy', displayOrder: 7 },
    ]);
  }

  // 9. Why Choose Us Benefits (6 core strengths)
  if ((await Benefit.countDocuments()) === 0) {
    await Benefit.insertMany([
      { title: 'Modern Technology', description: 'Built with actively maintained JavaScript, cloud, and mobile stacks.', icon: 'Zap', displayOrder: 1 },
      { title: 'Custom Development', description: 'Solutions engineered around your workflow rather than rigid templates.', icon: 'Cpu', displayOrder: 2 },
      { title: 'Responsive Design', description: 'Tailored layouts crafted for desktop, tablet, and mobile screens.', icon: 'MonitorSmartphone', displayOrder: 3 },
      { title: 'Scalable Architecture', description: 'Clean separation of concerns and indexed schemas ready to grow.', icon: 'Layers', displayOrder: 4 },
      { title: 'Performance Optimization', description: 'Fast bundle delivery, efficient APIs, and smooth interactions across devices.', icon: 'Gauge', displayOrder: 5 },
      { title: 'Client Support', description: 'Direct communication, deployment care, and long-term maintenance after launch.', icon: 'HeadphonesIcon', displayOrder: 6 },
    ]);
  }

  // 10. Pricing Packages
  if ((await PricingPackage.countDocuments()) === 0) {
    await PricingPackage.insertMany([
      {
        packageName: 'Business Website',
        service: 'Full Stack Web Development',
        description: 'Professional responsive company website with CMS admin controls.',
        price: 499,
        currency: 'USD',
        features: ['Responsive custom UI', 'Contact & inquiry workflow', 'SEO metadata setup', 'Deployment support'],
        deliveryTime: '1-2 Weeks',
        revisions: '3 Revisions',
        isPopular: false,
        displayOrder: 1,
      },
      {
        packageName: 'Full Stack Website',
        service: 'MERN Stack Development',
        description: 'Complete web application with MongoDB backend and admin dashboard.',
        price: 1299,
        currency: 'USD',
        features: ['React frontend + Admin panel', 'Express & MongoDB REST API', 'Authentication & RBAC', 'Email & media integration'],
        deliveryTime: '3-5 Weeks',
        revisions: 'Unlimited',
        isPopular: true,
        displayOrder: 2,
      },
      {
        packageName: 'E-commerce Website',
        service: 'E-commerce Development',
        description: 'Tailored online store with catalog, cart, and order management.',
        price: 1499,
        currency: 'USD',
        features: ['Product catalog & filters', 'Cart & checkout workflow', 'Order admin dashboard', 'Media optimization'],
        deliveryTime: '4-6 Weeks',
        revisions: 'Unlimited',
        isPopular: false,
        displayOrder: 3,
      },
      {
        packageName: 'Mobile Application',
        service: 'React Native App Development',
        description: 'Cross-platform iOS and Android app powered by REST APIs.',
        price: 1599,
        currency: 'USD',
        features: ['iOS & Android builds', 'REST API integration', 'Responsive mobile UI', 'Build & release assistance'],
        deliveryTime: '4-7 Weeks',
        revisions: '5 Revisions',
        isPopular: false,
        displayOrder: 4,
      },
      {
        packageName: 'Custom Software',
        service: 'Backend Development',
        description: 'Bespoke CRM, booking, portal, or internal operations software.',
        price: 1999,
        currency: 'USD',
        features: ['Custom architecture & schema', 'Multi-role dashboard', 'Analytics & activity logs', 'Priority handover support'],
        deliveryTime: '5-8 Weeks',
        revisions: 'Custom Scope',
        isPopular: false,
        displayOrder: 5,
      },
    ]);
  }

  // 11. FAQs
  if ((await FAQ.countDocuments()) === 0) {
    await FAQ.insertMany([
      {
        question: 'How do I start a project with you?',
        answer: 'Submit your project requirements through the inquiry form with your target timeline and preferred service. We review every inquiry and respond with next steps.',
        category: 'Process',
        displayOrder: 1,
      },
      {
        question: 'Can I update website content without touching code?',
        answer: 'Yes. Every editable section, service, project, blog post, FAQ, SEO tag, and setting is managed from the protected Admin Dashboard.',
        category: 'CMS & Admin',
        displayOrder: 2,
      },
      {
        question: 'Do you handle deployment to Vercel, Render, and MongoDB Atlas?',
        answer: 'Yes. We configure production environments, database clusters, Cloudinary media storage, email delivery, and custom domain deployment.',
        category: 'Deployment',
        displayOrder: 3,
      },
      {
        question: 'Do you provide full source code ownership?',
        answer: 'Yes. Upon project completion and handover, you receive full repository ownership and setup documentation.',
        category: 'Delivery',
        displayOrder: 4,
      },
    ]);
  }

  // 12. Footer (singleton)
  await Footer.findOneAndUpdate(
    { singletonKey: 'default' },
    {
      $setOnInsert: {
        singletonKey: 'default',
        heading: "Have an Idea? Let's Talk.",
        subHeading: 'Tell us about your website, mobile app, or custom software project.',
        ctaButton: { label: 'Start a Project', url: '/contact' },
        description: 'Software development and digital technology agency building scalable web, mobile, and backend solutions.',
        giantWordmark: '',
        copyrightText: 'ANJORA TECHNOLOGIES All rights reserved',
        navigationLinks: [
          { label: 'About Us', url: '/about' },
          { label: 'Services', url: '/services' },
          { label: 'Projects', url: '/projects' },
          { label: 'Pricing', url: '/pricing' },
          { label: 'Contact us', url: '/contact' },
        ],
        legalLinks: [
          { label: 'Privacy Policy', url: '/privacy-policy' },
          { label: 'Terms and Conditions', url: '/terms-and-conditions' },
        ],
        showServices: true,
        showPlatforms: true,
        showSocialLinks: true,
        showContactInfo: true,
      },
    },
    { upsert: true, new: true }
  );

  // 13. Homepage Sections configuration
  const initialSections = [
    { sectionKey: 'hero', heading: '', subtitle: '', isVisible: true, displayOrder: 1, animationPreset: 'none' },
    { sectionKey: 'about', heading: 'Thoughtful Engineering. Built for Real Business Outcomes.', subtitle: 'About Us', isVisible: true, displayOrder: 2, animationPreset: 'reveal' },
    { sectionKey: 'statistics', heading: 'By The Numbers', subtitle: 'Overview', isVisible: true, displayOrder: 3, animationPreset: 'fade-up' },
    { sectionKey: 'benefits', heading: 'Why Teams Build With Us', subtitle: 'Engineering Standards', isVisible: true, displayOrder: 4, animationPreset: 'reveal' },
    { sectionKey: 'process', heading: 'From Idea to Production', subtitle: 'How We Work', description: 'Every project moves through a structured, transparent engineering workflow with verifiable deliverables at each stage.', isVisible: true, displayOrder: 5, animationPreset: 'fade-up' },
    { sectionKey: 'services', heading: 'Services Built for Modern Products', subtitle: 'Capabilities', description: 'End-to-end engineering services tailored for startups, growing companies, and product teams.', buttonText: 'All Services', buttonUrl: '/services', isVisible: true, displayOrder: 6, animationPreset: 'fade-up' },
    { sectionKey: 'projects', heading: 'Selected Work', subtitle: 'Portfolio', description: 'Published engineering case studies across web, mobile, and custom business software.', buttonText: 'See all work', buttonUrl: '/projects', isVisible: true, displayOrder: 7, animationPreset: 'reveal' },
    { sectionKey: 'technologies', heading: 'Technologies We Work With', subtitle: 'Stack', isVisible: true, displayOrder: 8, animationPreset: 'fade-up' },
    { sectionKey: 'platforms', heading: "Let's Build Something Together", subtitle: 'Work With Us', isVisible: true, displayOrder: 9, animationPreset: 'fade-up' },
    { sectionKey: 'testimonials', heading: 'What Our Clients Say', subtitle: 'Testimonials', isVisible: true, displayOrder: 10, animationPreset: 'fade-up' },
    { sectionKey: 'blog', heading: 'Insights & Innovation', subtitle: 'Journal', buttonText: 'See all news', buttonUrl: '/blog', isVisible: true, displayOrder: 11, animationPreset: 'fade-up' },
    { sectionKey: 'pricing', heading: 'Flexible Development Solutions', subtitle: 'Pricing', buttonText: 'Compare Packages', buttonUrl: '/pricing', isVisible: true, displayOrder: 12, animationPreset: 'fade-up' },
    { sectionKey: 'faqs', heading: 'Frequently Asked Questions', subtitle: 'FAQ', isVisible: true, displayOrder: 13, animationPreset: 'fade-up' },
    { sectionKey: 'contact_cta', heading: "Let's Build Something Amazing", subtitle: 'Start a Project', description: 'Share your goals and let us architect a high-impact digital product together.', buttonText: 'Start a Project', buttonUrl: '/contact', isVisible: true, displayOrder: 14, animationPreset: 'reveal' },
  ];
  for (const section of initialSections) {
    await HomepageSection.updateOne(
      { sectionKey: section.sectionKey },
      { $setOnInsert: { ...section, status: 'published' } },
      { upsert: true }
    );
  }

  // 14. SEO Metadata
  const initialSeo = [
    {
      pageKey: 'home',
      metaTitle: 'ANJORA TECHNOLOGIES | Engineering Digital Experiences',
      metaDescription: 'Software development and digital technology agency providing MERN Stack, React Native, REST API, E-commerce, and custom business software.',
      keywords: ['ANJORA TECHNOLOGIES', 'MERN Stack', 'React Native', 'Web Development', 'REST API'],
    },
    {
      pageKey: 'about',
      metaTitle: 'About Us | ANJORA TECHNOLOGIES',
      metaDescription: 'Learn about our mission, vision, development approach, and software engineering values.',
      keywords: ['Software Agency', 'About', 'Technology Partner'],
    },
    {
      pageKey: 'services',
      metaTitle: 'Services | ANJORA TECHNOLOGIES',
      metaDescription: 'Explore full stack web, MERN, React Native mobile, backend API, e-commerce, and custom software development services.',
      keywords: ['Services', 'Full Stack', 'MERN', 'React Native', 'Backend'],
    },
    {
      pageKey: 'projects',
      metaTitle: 'Selected Work | ANJORA TECHNOLOGIES',
      metaDescription: 'Case studies and published software engineering projects.',
      keywords: ['Portfolio', 'Projects', 'Case Studies'],
    },
    {
      pageKey: 'technologies',
      metaTitle: 'Technologies | ANJORA TECHNOLOGIES',
      metaDescription: 'Modern web, mobile, database, and cloud technologies used across our builds.',
      keywords: ['React', 'Node.js', 'MongoDB', 'React Native'],
    },
    {
      pageKey: 'work-with-us',
      metaTitle: 'Work With Us | ANJORA TECHNOLOGIES',
      metaDescription: 'Connect and hire us through verified freelancing platforms and direct channels.',
      keywords: ['Hire Developer', 'Freelance Agency'],
    },
    {
      pageKey: 'pricing',
      metaTitle: 'Pricing | ANJORA TECHNOLOGIES',
      metaDescription: 'Transparent starting packages for websites, full-stack platforms, mobile apps, and custom software.',
      keywords: ['Pricing', 'Packages', 'Quote'],
    },
    {
      pageKey: 'blog',
      metaTitle: 'Insights & Blog | ANJORA TECHNOLOGIES',
      metaDescription: 'Articles on web development, mobile engineering, backend architecture, and software delivery.',
      keywords: ['Blog', 'Tutorials', 'Web Development'],
    },
    {
      pageKey: 'contact',
      metaTitle: 'Contact Us | ANJORA TECHNOLOGIES',
      metaDescription: 'Submit a project inquiry and start building your digital product.',
      keywords: ['Contact', 'Project Inquiry', 'Quote'],
    },
  ];
  for (const item of initialSeo) {
    await SEO.updateOne(
      { pageKey: item.pageKey },
      { $setOnInsert: { ...item, isActive: true } },
      { upsert: true }
    );
  }

  // 15. Legal Pages
  const initialLegal = [
    {
      pageType: 'privacy-policy',
      title: 'Privacy Policy',
      slug: 'privacy-policy',
      content:
        'This Privacy Policy describes how submitted project inquiries and anonymized website analytics are handled. Please update this policy from the Admin Dashboard with your exact business details.',
      version: '1.0',
      isPublished: true,
    },
    {
      pageType: 'terms-and-conditions',
      title: 'Terms and Conditions',
      slug: 'terms-and-conditions',
      content:
        'These Terms and Conditions govern access to this website and engagement for software development services. Please customize these terms from the Admin Dashboard.',
      version: '1.0',
      isPublished: true,
    },
  ];
  for (const doc of initialLegal) {
    await LegalPage.updateOne(
      { slug: doc.slug },
      { $setOnInsert: doc },
      { upsert: true }
    );
  }

  // eslint-disable-next-line no-console
  console.log('[Seed Website] Idempotent initial website data ensured cleanly.');
  await disconnectDatabase();
};

seedInitialData().catch(async (err) => {
  // eslint-disable-next-line no-console
  console.error('[Seed Website Error]', err.message);
  await disconnectDatabase();
  process.exit(1);
});
