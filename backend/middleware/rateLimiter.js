const rateLimit = require('express-rate-limit');
const { env } = require('../config/env');

const createLimiter = ({ windowMs, max, message, skipInTest = true }) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    skip: () => skipInTest && env.isTest,
    handler: (req, res) => {
      res.status(429).json({
        success: false,
        code: 'RATE_LIMIT_EXCEEDED',
        message,
      });
    },
  });

const generalApiLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: 'Too many requests from this IP. Please try again later.',
});

const authLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: 'Too many authentication attempts. Please wait 15 minutes and try again.',
});

const inquiryLimiter = createLimiter({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: 'Too many inquiry submissions from this IP. Please try again later.',
});

const analyticsLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  max: 120,
  message: 'Analytics event rate limit exceeded.',
});

module.exports = {
  generalApiLimiter,
  authLimiter,
  inquiryLimiter,
  analyticsLimiter,
};
