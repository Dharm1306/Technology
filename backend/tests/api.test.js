const request = require('supertest');
const Admin = require('../models/Admin');
const Inquiry = require('../models/Inquiry');
const Media = require('../models/Media');
const { ROLES } = require('../config/constants');
const { cloudinary } = require('../config/cloudinary');
const nodemailer = require('nodemailer');

const app = require('../app');

const API = '/api/v1';

const createAndLoginAdmin = async ({
  name = 'Super Admin',
  email = 'super@anjora.test',
  password = 'StrongPassword123!',
  role = ROLES.SUPER_ADMIN,
} = {}) => {
  await Admin.create({ name, email, password, role, isActive: true });
  const res = await request(app)
    .post(`${API}/admin/auth/login`)
    .send({ email, password });
  return {
    token: res.body.data.token,
    admin: res.body.data.admin,
  };
};

describe('ANJORA TECHNOLOGIES Backend API', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('Health & Security Baseline', () => {
    it('GET /api/v1/health returns ok and connected DB state', async () => {
      const res = await request(app).get(`${API}/health`);
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.status).toBe('ok');
      expect(res.body.data.databaseState).toBe('connected');
    });

    it('rejects public admin registration attempts with 404', async () => {
      const res = await request(app)
        .post(`${API}/admin/auth/register`)
        .send({ email: 'hacker@example.com', password: 'Password123!' });
      expect(res.status).toBe(404);
    });
  });

  describe('Module 1: Admin Authentication & RBAC', () => {
    it('logs in, reads/updates profile, changes password, revokes old tokens, and logs out', async () => {
      const { token } = await createAndLoginAdmin();

      // Profile read
      const meRes = await request(app)
        .get(`${API}/admin/auth/me`)
        .set('Authorization', `Bearer ${token}`);
      expect(meRes.status).toBe(200);
      expect(meRes.body.data.email).toBe('super@anjora.test');

      // Profile update
      const patchRes = await request(app)
        .patch(`${API}/admin/auth/me`)
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Updated Super Admin' });
      expect(patchRes.status).toBe(200);
      expect(patchRes.body.data.name).toBe('Updated Super Admin');

      // Change password
      const passRes = await request(app)
        .patch(`${API}/admin/auth/change-password`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          currentPassword: 'StrongPassword123!',
          newPassword: 'NewStrongPassword456!',
        });
      expect(passRes.status).toBe(200);
      const newToken = passRes.body.data.token;
      expect(newToken).toBeTruthy();

      // Old token must be rejected
      const revokedRes = await request(app)
        .get(`${API}/admin/auth/me`)
        .set('Authorization', `Bearer ${token}`);
      expect(revokedRes.status).toBe(401);

      // Logout revokes new token too
      const logoutRes = await request(app)
        .post(`${API}/admin/auth/logout`)
        .set('Authorization', `Bearer ${newToken}`);
      expect(logoutRes.status).toBe(200);

      const afterLogout = await request(app)
        .get(`${API}/admin/auth/me`)
        .set('Authorization', `Bearer ${newToken}`);
      expect(afterLogout.status).toBe(401);
    });

    it('enforces role-based permissions between super_admin and editor', async () => {
      const { token: editorToken } = await createAndLoginAdmin({
        name: 'Editor User',
        email: 'editor@anjora.test',
        role: ROLES.EDITOR,
      });

      // Editor cannot manage website settings or admin users
      const settingsRes = await request(app)
        .put(`${API}/admin/settings`)
        .set('Authorization', `Bearer ${editorToken}`)
        .send({ siteTitle: 'Unauthorized Change' });
      expect(settingsRes.status).toBe(403);

      const usersRes = await request(app)
        .get(`${API}/admin/auth/users`)
        .set('Authorization', `Bearer ${editorToken}`);
      expect(usersRes.status).toBe(403);

      // Editor CAN manage blogs
      const blogRes = await request(app)
        .post(`${API}/admin/blogs`)
        .set('Authorization', `Bearer ${editorToken}`)
        .send({
          title: 'Scaling Node.js APIs cleanly',
          content: 'Detailed engineering guide for building scalable Express APIs with MongoDB.',
          author: { name: 'Editor User' },
          category: 'Backend',
          status: 'published',
        });
      expect(blogRes.status).toBe(201);
    });
  });

  describe('Modules 3-7: Company, Hero, Projects, Services, Technologies', () => {
    it('manages company info and returns only published/active items publicly', async () => {
      const { token } = await createAndLoginAdmin();

      // Company upsert & public fetch
      const companyPut = await request(app)
        .put(`${API}/admin/company`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          companyName: 'ANJORA TECHNOLOGIES',
          tagline: 'MERN & Mobile App Experts',
          contact: { email: 'hello@anjoratechnologies.com' },
        });
      expect(companyPut.status).toBe(200);

      const publicCompany = await request(app).get(`${API}/public/company`);
      expect(publicCompany.status).toBe(200);
      expect(publicCompany.body.data.companyName).toBe('ANJORA TECHNOLOGIES');

      // Hero section active vs inactive
      await request(app)
        .post(`${API}/admin/hero`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          mainHeading: 'Active Hero Heading',
          animatedTexts: ['MERN Stack', 'React Native'],
          isActive: true,
        });
      await request(app)
        .post(`${API}/admin/hero`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          mainHeading: 'Inactive Hero Heading',
          isActive: false,
        });

      const publicHero = await request(app).get(`${API}/public/hero`);
      expect(publicHero.status).toBe(200);
      expect(publicHero.body.data).toHaveLength(1);
      expect(publicHero.body.data[0].mainHeading).toBe('Active Hero Heading');

      // Projects draft vs published + slug lookup + views increment
      await request(app)
        .post(`${API}/admin/projects`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: 'Draft Internal Tool',
          description: 'Internal software that must remain hidden on public APIs.',
          category: 'Custom Business Software',
          status: 'draft',
        });

      const pubProjCreate = await request(app)
        .post(`${API}/admin/projects`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: 'E-commerce Storefront Platform',
          description: 'Full MERN stack e-commerce platform with payment gateway.',
          category: 'E-commerce Development',
          technologies: ['React', 'Node.js', 'MongoDB'],
          isFeatured: true,
          status: 'published',
        });
      expect(pubProjCreate.status).toBe(201);
      const slug = pubProjCreate.body.data.slug;

      const publicProjects = await request(app).get(
        `${API}/public/projects?search=E-commerce`
      );
      expect(publicProjects.status).toBe(200);
      expect(publicProjects.body.data).toHaveLength(1);

      const detailRes = await request(app).get(`${API}/public/projects/${slug}`);
      expect(detailRes.status).toBe(200);
      expect(detailRes.body.data.views).toBe(1);

      // Services & Technologies
      await request(app)
        .post(`${API}/admin/services`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: 'REST API Development',
          description: 'Production Node.js and Express.js API development service.',
          startingPrice: 600,
          isActive: true,
        });
      await request(app)
        .post(`${API}/admin/technologies`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: 'MongoDB',
          category: 'database',
          experience: '4+ years',
          isActive: true,
        });

      const [pubServices, pubTech] = await Promise.all([
        request(app).get(`${API}/public/services`),
        request(app).get(`${API}/public/technologies`),
      ]);
      expect(pubServices.body.data).toHaveLength(1);
      expect(pubTech.body.data).toHaveLength(1);
    });
  });

  describe('Modules 8, 9 & 18: Client Inquiries, Email Delivery Tracking & Notifications', () => {
    it('saves inquiry before sending email, blocks public reads, tracks delivery, and supports retry', async () => {
      const { token } = await createAndLoginAdmin();

      // Configure company email
      await request(app)
        .put(`${API}/admin/company`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          companyName: 'ANJORA TECHNOLOGIES',
          contact: { email: 'owner@anjoratechnologies.com' },
        });

      // Public cannot list inquiries
      const unauthGet = await request(app).get(`${API}/admin/inquiries`);
      expect(unauthGet.status).toBe(401);

      // Honeypot spam protection blocks bots
      const spamRes = await request(app)
        .post(`${API}/public/inquiries`)
        .send({
          clientName: 'Bot User',
          email: 'bot@example.com',
          requiredService: 'MERN Stack Development',
          projectTitle: 'Spam Project',
          projectDescription: 'Automated bot submission trying to spam the form.',
          website: 'http://spam.example.com',
        });
      expect(spamRes.status).toBe(400);

      // Submit valid inquiry while SMTP is not configured -> inquiry still saved & failure tracked
      const submitRes = await request(app)
        .post(`${API}/public/inquiries`)
        .send({
          clientName: 'Jane Client',
          email: 'jane@clientcorp.com',
          phone: '+1-555-0100',
          companyName: 'ClientCorp',
          requiredService: 'MERN Stack Development',
          projectTitle: 'SaaS Analytics Portal',
          projectDescription:
            'We need a full MERN stack portal with custom role permissions.',
          budget: '$3000 - $5000',
          deadline: '6 weeks',
          contactMethod: 'email',
        });
      expect(submitRes.status).toBe(201);
      const inquiryId = submitRes.body.data.inquiryId;
      expect(submitRes.body.data.emailDelivery.adminNotification).toBe('failed');
      expect(submitRes.body.data.emailDelivery.clientConfirmation).toBe('failed');

      const savedInquiry = await Inquiry.findById(inquiryId);
      expect(savedInquiry).not.toBeNull();
      expect(savedInquiry.isRead).toBe(false);

      // Notifications created for admin
      const notifRes = await request(app)
        .get(`${API}/admin/notifications`)
        .set('Authorization', `Bearer ${token}`);
      expect(notifRes.status).toBe(200);
      expect(notifRes.body.data.length).toBeGreaterThanOrEqual(1);

      // Admin reads inquiry -> automatically marks read
      const adminGet = await request(app)
        .get(`${API}/admin/inquiries/${inquiryId}`)
        .set('Authorization', `Bearer ${token}`);
      expect(adminGet.status).toBe(200);
      expect(adminGet.body.data.isRead).toBe(true);

      // Now configure SMTP env + mock nodemailer transporter and retry failed emails
      process.env.SMTP_HOST = 'smtp.mock.test';
      process.env.SMTP_USER = 'mockuser';
      process.env.SMTP_PASS = 'mockpass';
      const { env } = require('../config/env');
      env.email.smtp.host = 'smtp.mock.test';
      env.email.smtp.user = 'mockuser';
      env.email.smtp.pass = 'mockpass';

      jest.spyOn(nodemailer, 'createTransport').mockReturnValue({
        sendMail: jest.fn().mockResolvedValue({ messageId: 'mock-msg-id-123' }),
      });

      const retryRes = await request(app)
        .post(`${API}/admin/inquiries/${inquiryId}/retry-email`)
        .set('Authorization', `Bearer ${token}`)
        .send({ target: 'all' });
      expect(retryRes.status).toBe(200);

      const updatedInquiry = await Inquiry.findById(inquiryId);
      expect(updatedInquiry.emailDelivery.adminNotification.status).toBe('sent');
      expect(updatedInquiry.emailDelivery.clientConfirmation.status).toBe('sent');
    });
  });

  describe('Modules 2, 10-17, 19-22: Platforms, Content, Media, Analytics, SEO, Legal, Settings, Dashboard', () => {
    it('supports platforms click tracking, testimonials approval, media unused cleanup, analytics, SEO, legal, settings & dashboard', async () => {
      const { token } = await createAndLoginAdmin();

      // Platform create & public click tracking
      const platRes = await request(app)
        .post(`${API}/admin/platforms`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: 'Upwork',
          platformType: 'upwork',
          profileUrl: 'https://www.upwork.com/freelancers/anjora',
          buttonText: 'Hire on Upwork',
          isActive: true,
        });
      expect(platRes.status).toBe(201);
      const platformId = platRes.body.data._id;

      const clickRes = await request(app).post(
        `${API}/public/platforms/${platformId}/click`
      );
      expect(clickRes.status).toBe(200);
      expect(clickRes.body.data.clickCount).toBe(1);

      // Public testimonial goes pending until admin approves
      const pubTestim = await request(app)
        .post(`${API}/public/testimonials`)
        .send({
          clientName: 'Alex Founder',
          companyName: 'StartupX',
          review: 'ANJORA TECHNOLOGIES delivered our REST API ahead of schedule.',
          rating: 5,
        });
      expect(pubTestim.status).toBe(201);

      const listBeforeApprove = await request(app).get(
        `${API}/public/testimonials`
      );
      expect(listBeforeApprove.body.data).toHaveLength(0);

      await request(app)
        .patch(`${API}/admin/testimonials/${pubTestim.body.data.id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ approvalStatus: 'approved' });

      const listAfterApprove = await request(app).get(
        `${API}/public/testimonials`
      );
      expect(listAfterApprove.body.data).toHaveLength(1);

      // Team, FAQ, Pricing, SEO, Legal
      await request(app)
        .post(`${API}/admin/team`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          name: 'Dharm Kalathiya',
          designation: 'Founder & Lead Engineer',
          skills: ['MERN', 'React Native'],
        });
      await request(app)
        .post(`${API}/admin/faqs`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          question: 'What tech stack do you specialize in?',
          answer: 'MERN stack, React Native, and Node.js REST APIs.',
        });
      await request(app)
        .post(`${API}/admin/pricing`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          packageName: 'MVP Starter',
          price: 799,
          deliveryTime: '2 weeks',
          isPopular: true,
        });
      await request(app)
        .post(`${API}/admin/seo`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          pageKey: 'home',
          metaTitle: 'ANJORA TECHNOLOGIES | Software Agency',
          metaDescription: 'MERN Stack and React Native development agency.',
        });
      await request(app)
        .post(`${API}/admin/legal`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          pageType: 'privacy-policy',
          title: 'Privacy Policy',
          content: 'This is our full privacy policy document for website visitors.',
          isPublished: true,
        });

      const [teamPub, faqPub, pricePub, seoPub, legalPub] = await Promise.all([
        request(app).get(`${API}/public/team`),
        request(app).get(`${API}/public/faqs`),
        request(app).get(`${API}/public/pricing`),
        request(app).get(`${API}/public/seo/home`),
        request(app).get(`${API}/public/legal`),
      ]);
      expect(teamPub.body.data).toHaveLength(1);
      expect(faqPub.body.data).toHaveLength(1);
      expect(pricePub.body.data).toHaveLength(1);
      expect(seoPub.body.data.pageKey).toBe('home');
      expect(legalPub.body.data).toHaveLength(1);

      // Media Library: upload mock + unused cleanup
      const { env } = require('../config/env');
      env.cloudinary.cloudName = 'mock-cloud';
      env.cloudinary.apiKey = 'mock-key';
      env.cloudinary.apiSecret = 'mock-secret';

      jest.spyOn(cloudinary.uploader, 'upload_stream').mockImplementation((opts, cb) => {
        const { Writable } = require('stream');
        return new Writable({
          write(chunk, encoding, next) {
            next();
          },
          final(done) {
            cb(null, {
              secure_url: 'https://res.cloudinary.com/mock/image/upload/v1/sample.png',
              public_id: 'anjora-technologies/general/sample',
              format: 'png',
              bytes: 1024,
              width: 800,
              height: 600,
            });
            done();
          },
        });
      });
      jest.spyOn(cloudinary.uploader, 'destroy').mockResolvedValue({ result: 'ok' });

      const uploadRes = await request(app)
        .post(`${API}/admin/media/upload`)
        .set('Authorization', `Bearer ${token}`)
        .field('altText', 'Sample asset')
        .attach('file', Buffer.from('fake-png-content'), {
          filename: 'sample.png',
          contentType: 'image/png',
        });
      expect(uploadRes.status).toBe(201);

      // Reject unsupported file types
      const invalidUpload = await request(app)
        .post(`${API}/admin/media/upload`)
        .set('Authorization', `Bearer ${token}`)
        .attach('file', Buffer.from('plain text'), {
          filename: 'malicious.txt',
          contentType: 'text/plain',
        });
      expect(invalidUpload.status).toBe(400);

      // Delete unused media
      const cleanupRes = await request(app)
        .delete(`${API}/admin/media/unused`)
        .set('Authorization', `Bearer ${token}`);
      expect(cleanupRes.status).toBe(200);
      expect(cleanupRes.body.data.deletedCount).toBe(1);
      expect(await Media.countDocuments()).toBe(0);

      // Analytics tracking & overview
      const trackRes = await request(app)
        .post(`${API}/public/analytics/track`)
        .send({ eventType: 'page_view', path: '/' });
      expect(trackRes.status).toBe(201);

      const analyticsOverview = await request(app)
        .get(`${API}/admin/analytics/overview`)
        .set('Authorization', `Bearer ${token}`);
      expect(analyticsOverview.status).toBe(200);
      expect(analyticsOverview.body.data.totals.pageViews).toBe(1);
      expect(analyticsOverview.body.data.totals.platformClicks).toBe(1);

      // Dashboard & Activity Logs
      const [dashboardRes, logsRes] = await Promise.all([
        request(app)
          .get(`${API}/admin/dashboard`)
          .set('Authorization', `Bearer ${token}`),
        request(app)
          .get(`${API}/admin/activity-logs`)
          .set('Authorization', `Bearer ${token}`),
      ]);
      expect(dashboardRes.status).toBe(200);
      expect(dashboardRes.body.data.counts.totalFreelancingPlatformClicks).toBe(1);
      expect(logsRes.status).toBe(200);
      expect(logsRes.body.data.length).toBeGreaterThan(0);

      // Website Settings + Maintenance Mode check
      await request(app)
        .put(`${API}/admin/settings`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          maintenanceMode: {
            enabled: true,
            message: 'Upgrading servers',
            allowedIPs: [],
          },
        });

      const blockedPublic = await request(app).get(`${API}/public/projects`);
      expect(blockedPublic.status).toBe(503);
      expect(blockedPublic.body.code).toBe('MAINTENANCE_MODE');

      // Exempt routes like /public/settings still respond during maintenance
      const settingsDuringMaint = await request(app).get(`${API}/public/settings`);
      expect(settingsDuringMaint.status).toBe(200);
      expect(settingsDuringMaint.body.data.maintenanceMode.enabled).toBe(true);
    });
  });

  describe('Extended CMS Modules, Combined Homepage API, Inquiry Reply & Sitemap', () => {
    it('serves combined /api/v1/homepage, sitemap.xml, and manages all CMS modules', async () => {
      const { token } = await createAndLoginAdmin();

      await Promise.all([
        request(app)
          .post(`${API}/admin/navigation`)
          .set('Authorization', `Bearer ${token}`)
          .send({ label: 'Home', url: '/', location: 'both', isVisible: true, displayOrder: 1 }),
        request(app)
          .put(`${API}/admin/about`)
          .set('Authorization', `Bearer ${token}`)
          .send({
            heading: 'Technology Meets Creativity.',
            introduction: 'Agency intro from DB.',
            isActive: true,
          }),
        request(app)
          .post(`${API}/admin/statistics`)
          .set('Authorization', `Bearer ${token}`)
          .send({ label: 'Projects Delivered', value: 12, suffix: '+', displayOrder: 1 }),
        request(app)
          .post(`${API}/admin/process`)
          .set('Authorization', `Bearer ${token}`)
          .send({ stepNumber: '01', title: 'Discovery', description: 'Scoping goals.', displayOrder: 1 }),
        request(app)
          .post(`${API}/admin/benefits`)
          .set('Authorization', `Bearer ${token}`)
          .send({ title: 'Custom Development', description: 'Tailored builds.', displayOrder: 1 }),
        request(app)
          .put(`${API}/admin/footer`)
          .set('Authorization', `Bearer ${token}`)
          .send({ heading: "Have an Idea? Let's Talk.", giantWordmark: 'ANJORA' }),
        request(app)
          .post(`${API}/admin/social-links`)
          .set('Authorization', `Bearer ${token}`)
          .send({ platform: 'GitHub', url: 'https://github.com/anjora', displayOrder: 1 }),
        request(app)
          .post(`${API}/admin/sections`)
          .set('Authorization', `Bearer ${token}`)
          .send({ sectionKey: 'hero', isVisible: true, status: 'published', displayOrder: 1 }),
        request(app)
          .put(`${API}/admin/settings`)
          .set('Authorization', `Bearer ${token}`)
          .send({
            theme: { primaryBg: '#050505', primaryAccent: '#B6FF00' },
          }),
      ]);

      const homepageRes = await request(app).get(`${API}/homepage`);
      expect(homepageRes.status).toBe(200);
      expect(homepageRes.body.data.navigation).toHaveLength(1);
      expect(homepageRes.body.data.about.heading).toBe('Technology Meets Creativity.');
      expect(homepageRes.body.data.statistics).toHaveLength(1);
      expect(homepageRes.body.data.processSteps).toHaveLength(1);
      expect(homepageRes.body.data.benefits).toHaveLength(1);
      expect(homepageRes.body.data.footer.giantWordmark).toBe('ANJORA');
      expect(homepageRes.body.data.socialLinks).toHaveLength(1);
      expect(homepageRes.body.data.sections).toHaveLength(1);
      expect(homepageRes.body.data.settings.theme.primaryAccent).toBe('#B6FF00');

      const sitemapRes = await request(app).get(`${API}/sitemap.xml`);
      expect(sitemapRes.status).toBe(200);
      expect(sitemapRes.headers['content-type']).toContain('xml');
      expect(sitemapRes.text).toContain('<urlset');

      // Inquiry number generation + admin email reply
      const inqRes = await request(app)
        .post(`${API}/public/inquiries`)
        .send({
          clientName: 'Sam Client',
          email: 'sam@example.com',
          requiredService: 'Full Stack Web Development',
          projectTitle: 'Custom Portal',
          projectDescription: 'Need a full-stack custom web portal.',
          privacyConsent: true,
        });
      expect(inqRes.status).toBe(201);
      expect(inqRes.body.data.inquiryNumber).toMatch(/^ANJ-\d{4}-/);

      const { env } = require('../config/env');
      env.email.smtp.host = 'smtp.mock.test';
      env.email.smtp.user = 'mockuser';
      env.email.smtp.pass = 'mockpass';
      jest.spyOn(nodemailer, 'createTransport').mockReturnValue({
        sendMail: jest.fn().mockResolvedValue({ messageId: 'reply-msg-1' }),
      });

      const replyRes = await request(app)
        .post(`${API}/admin/inquiries/${inqRes.body.data.inquiryId}/reply`)
        .set('Authorization', `Bearer ${token}`)
        .send({
          subject: 'Re: Custom Portal',
          message: 'Thanks for reaching out! Let us schedule a call.',
        });
      expect(replyRes.status).toBe(200);
      expect(replyRes.body.data.replies).toHaveLength(1);
      expect(replyRes.body.data.replies[0].status).toBe('sent');
    });
  });
});
