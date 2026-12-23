const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const parseList = (value, fallback = []) => {
  if (!value) return fallback;
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
};

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  isTest: process.env.NODE_ENV === 'test',
  port: parseInt(process.env.PORT || '5000', 10),
  apiPrefix: process.env.API_PREFIX || '/api/v1',
  trustProxy: process.env.TRUST_PROXY ? Number(process.env.TRUST_PROXY) : 1,

  mongoUri:
    process.env.MONGODB_URI ||
    'mongodb://127.0.0.1:27017/anjora_technologies',

  jwt: {
    secret:
      process.env.JWT_SECRET ||
      (process.env.NODE_ENV === 'test'
        ? 'test-only-jwt-secret-key-at-least-32-chars'
        : ''),
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    cookieName: process.env.JWT_COOKIE_NAME || 'anjora_admin_token',
  },

  corsOrigins: parseList(process.env.CORS_ORIGINS, [
    'http://localhost:3000',
    'http://localhost:5173',
  ]),

  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
    baseFolder: process.env.CLOUDINARY_BASE_FOLDER || 'anjora-technologies',
  },

  email: {
    provider: (process.env.EMAIL_PROVIDER || 'nodemailer').toLowerCase(),
    fromName: process.env.EMAIL_FROM_NAME || 'Agency Notifications',
    fromEmail: process.env.EMAIL_FROM_EMAIL || 'no-reply@example.com',
    adminNotificationEmail: process.env.ADMIN_NOTIFICATION_EMAIL || '',
    smtp: {
      host: process.env.SMTP_HOST || '',
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true',
      user: process.env.SMTP_USER || '',
      pass: process.env.SMTP_PASS || '',
    },
    resendApiKey: process.env.RESEND_API_KEY || '',
  },

  analyticsIpSalt:
    process.env.ANALYTICS_IP_SALT || 'default-analytics-salt-change-in-prod',
  maxUploadFileSizeMb: parseInt(process.env.MAX_UPLOAD_FILE_SIZE_MB || '5', 10),
};

const validateEnv = () => {
  if (env.isTest) return;

  const missing = [];
  if (!process.env.MONGODB_URI) missing.push('MONGODB_URI');
  if (!env.jwt.secret || env.jwt.secret.length < 32) {
    missing.push('JWT_SECRET (minimum 32 characters)');
  }

  if (missing.length > 0) {
    const message = `Missing or invalid critical environment variables: ${missing.join(', ')}`;
    if (env.isProduction) {
      throw new Error(message);
    }
    // eslint-disable-next-line no-console
    console.warn(`[ENV WARNING] ${message}`);
  }
};

module.exports = { env, validateEnv };
