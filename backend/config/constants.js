const ROLES = Object.freeze({
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  EDITOR: 'editor',
});

const ROLE_PERMISSIONS = Object.freeze({
  [ROLES.SUPER_ADMIN]: ['*'],
  [ROLES.ADMIN]: [
    'dashboard:read',
    'company:manage',
    'navigation:manage',
    'hero:manage',
    'about:manage',
    'statistics:manage',
    'projects:manage',
    'services:manage',
    'technologies:manage',
    'process:manage',
    'benefits:manage',
    'inquiries:manage',
    'emails:manage',
    'platforms:manage',
    'testimonials:manage',
    'team:manage',
    'blogs:manage',
    'faqs:manage',
    'pricing:manage',
    'media:manage',
    'analytics:read',
    'notifications:manage',
    'seo:manage',
    'legal:manage',
    'footer:manage',
    'social_links:manage',
    'sections:manage',
    'activity_logs:read',
    'settings:read',
  ],
  [ROLES.EDITOR]: [
    'dashboard:read',
    'navigation:manage',
    'hero:manage',
    'about:manage',
    'statistics:manage',
    'projects:manage',
    'services:manage',
    'technologies:manage',
    'process:manage',
    'benefits:manage',
    'testimonials:manage',
    'blogs:manage',
    'faqs:manage',
    'media:manage',
    'seo:manage',
    'sections:manage',
    'notifications:read',
  ],
});

const INQUIRY_STATUSES = Object.freeze([
  'new',
  'in_discussion',
  'accepted',
  'in_progress',
  'completed',
  'rejected',
  'archived',
  'in_review',
  'contacted',
  'proposal_sent',
  'converted',
  'closed',
  'spam',
]);

const PROJECT_TYPES = Object.freeze(['personal', 'client']);
const PUBLISH_STATUSES = Object.freeze(['draft', 'published']);
const APPROVAL_STATUSES = Object.freeze(['pending', 'approved', 'rejected']);

const PLATFORM_TYPES = Object.freeze([
  'fiverr',
  'upwork',
  'guru',
  'freelancer',
  'linkedin',
  'github',
  'whatsapp',
  'other',
]);

const TECHNOLOGY_CATEGORIES = Object.freeze([
  'frontend',
  'backend',
  'mobile',
  'database',
  'devops',
  'cloud',
  'testing',
  'tools',
  'other',
]);

const LEGAL_PAGE_TYPES = Object.freeze([
  'privacy-policy',
  'terms-and-conditions',
  'service-agreement',
  'refund-policy',
  'cookie-policy',
  'other',
]);

const ANALYTICS_EVENT_TYPES = Object.freeze([
  'page_view',
  'project_view',
  'platform_click',
]);

const ALLOWED_IMAGE_MIME_TYPES = Object.freeze([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
  'image/svg+xml',
  'image/x-icon',
  'image/vnd.microsoft.icon',
]);

const ALLOWED_VIDEO_MIME_TYPES = Object.freeze([
  'video/mp4',
  'video/webm',
  'video/quicktime',
]);

const ALLOWED_MEDIA_MIME_TYPES = Object.freeze([
  ...ALLOWED_IMAGE_MIME_TYPES,
  ...ALLOWED_VIDEO_MIME_TYPES,
]);

module.exports = {
  ROLES,
  ROLE_PERMISSIONS,
  INQUIRY_STATUSES,
  PROJECT_TYPES,
  PUBLISH_STATUSES,
  APPROVAL_STATUSES,
  PLATFORM_TYPES,
  TECHNOLOGY_CATEGORIES,
  LEGAL_PAGE_TYPES,
  ANALYTICS_EVENT_TYPES,
  ALLOWED_IMAGE_MIME_TYPES,
  ALLOWED_VIDEO_MIME_TYPES,
  ALLOWED_MEDIA_MIME_TYPES,
};
