export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export const AUTH_TOKEN_KEY = 'anjora_admin_token';

export const INQUIRY_STATUS_OPTIONS = [
  { value: 'new', label: 'New' },
  { value: 'in_discussion', label: 'In Discussion' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'archived', label: 'Archived' },
];

export const TECH_CATEGORIES = [
  'frontend',
  'backend',
  'mobile',
  'database',
  'devops',
  'cloud',
  'testing',
  'tools',
  'other',
];

export const PLATFORM_TYPES = [
  'fiverr',
  'upwork',
  'guru',
  'freelancer',
  'linkedin',
  'github',
  'whatsapp',
  'other',
];

export const SECTION_KEYS = [
  'hero',
  'about',
  'statistics',
  'services',
  'projects',
  'technologies',
  'process',
  'benefits',
  'platforms',
  'testimonials',
  'blog',
  'pricing',
  'faqs',
  'contact_cta',
];
