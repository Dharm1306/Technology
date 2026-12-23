import React, { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from './ProtectedRoute';
import Loader from '../components/common/Loader';

// Public Pages (lazy-loaded for optimal bundle splitting)
const Home = lazy(() => import('../pages/Home'));
const About = lazy(() => import('../pages/About'));
const Services = lazy(() => import('../pages/Services'));
const ServiceDetails = lazy(() => import('../pages/ServiceDetails'));
const Projects = lazy(() => import('../pages/Projects'));
const ProjectDetails = lazy(() => import('../pages/ProjectDetails'));
const Technologies = lazy(() => import('../pages/Technologies'));
const WorkWithUs = lazy(() => import('../pages/WorkWithUs'));
const Pricing = lazy(() => import('../pages/Pricing'));
const Blog = lazy(() => import('../pages/Blog'));
const BlogDetails = lazy(() => import('../pages/BlogDetails'));
const Contact = lazy(() => import('../pages/Contact'));
const PrivacyPolicy = lazy(() => import('../pages/PrivacyPolicy'));
const Terms = lazy(() => import('../pages/Terms'));
const NotFound = lazy(() => import('../pages/NotFound'));

// Admin Pages
const AdminLogin = lazy(() => import('../pages/admin/Login'));
const AdminDashboard = lazy(() => import('../pages/admin/Dashboard'));
const AdminCompany = lazy(() => import('../pages/admin/Company'));
const AdminNavigation = lazy(() => import('../pages/admin/Navigation'));
const AdminHero = lazy(() => import('../pages/admin/Hero'));
const AdminAbout = lazy(() => import('../pages/admin/About'));
const AdminStatistics = lazy(() => import('../pages/admin/Statistics'));
const AdminProjects = lazy(() => import('../pages/admin/Projects'));
const AdminServices = lazy(() => import('../pages/admin/Services'));
const AdminTechnologies = lazy(() => import('../pages/admin/Technologies'));
const AdminProcess = lazy(() => import('../pages/admin/Process'));
const AdminBenefits = lazy(() => import('../pages/admin/Benefits'));
const AdminInquiries = lazy(() => import('../pages/admin/Inquiries'));
const AdminPlatforms = lazy(() => import('../pages/admin/Platforms'));
const AdminTestimonials = lazy(() => import('../pages/admin/Testimonials'));
const AdminTeam = lazy(() => import('../pages/admin/Team'));
const AdminBlogs = lazy(() => import('../pages/admin/Blogs'));
const AdminPricing = lazy(() => import('../pages/admin/Pricing'));
const AdminFAQs = lazy(() => import('../pages/admin/FAQs'));
const AdminMedia = lazy(() => import('../pages/admin/Media'));
const AdminNotifications = lazy(() => import('../pages/admin/Notifications'));
const AdminAnalytics = lazy(() => import('../pages/admin/Analytics'));
const AdminSEO = lazy(() => import('../pages/admin/SEO'));
const AdminLegalPages = lazy(() => import('../pages/admin/LegalPages'));
const AdminFooter = lazy(() => import('../pages/admin/Footer'));
const AdminSocialLinks = lazy(() => import('../pages/admin/SocialLinks'));
const AdminSections = lazy(() => import('../pages/admin/Sections'));
const AdminActivity = lazy(() => import('../pages/admin/Activity'));
const AdminSettings = lazy(() => import('../pages/admin/Settings'));
const AdminProfile = lazy(() => import('../pages/admin/Profile'));

const AppRoutes = () => (
  <Suspense fallback={<Loader fullScreen />}>
    <AnimatePresence mode="wait">
      <Routes>
        {/* Public Website Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetails />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/technologies" element={<Technologies />} />
          <Route path="/work-with-us" element={<WorkWithUs />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<Terms />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin Auth Route */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Dashboard Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="company" element={<AdminCompany />} />
          <Route path="navigation" element={<AdminNavigation />} />
          <Route path="hero" element={<AdminHero />} />
          <Route path="about" element={<AdminAbout />} />
          <Route path="statistics" element={<AdminStatistics />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="technologies" element={<AdminTechnologies />} />
          <Route path="process" element={<AdminProcess />} />
          <Route path="benefits" element={<AdminBenefits />} />
          <Route path="inquiries" element={<AdminInquiries />} />
          <Route path="platforms" element={<AdminPlatforms />} />
          <Route path="testimonials" element={<AdminTestimonials />} />
          <Route path="team" element={<AdminTeam />} />
          <Route path="blogs" element={<AdminBlogs />} />
          <Route path="pricing" element={<AdminPricing />} />
          <Route path="faqs" element={<AdminFAQs />} />
          <Route path="media" element={<AdminMedia />} />
          <Route path="notifications" element={<AdminNotifications />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="seo" element={<AdminSEO />} />
          <Route path="legal" element={<AdminLegalPages />} />
          <Route path="footer" element={<AdminFooter />} />
          <Route path="social-links" element={<AdminSocialLinks />} />
          <Route path="sections" element={<AdminSections />} />
          <Route path="activity" element={<AdminActivity />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="profile" element={<AdminProfile />} />
        </Route>
      </Routes>
    </AnimatePresence>
  </Suspense>
);

export default AppRoutes;
