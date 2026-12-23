const crypto = require('crypto');
const { env } = require('../config/env');

/**
 * Extract client IP considering reverse proxies.
 */
const getClientIp = (req) => {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || 'unknown';
};

/**
 * Hash an IP address with a daily rotating or secret salt so raw IPs are not stored in analytics.
 */
const hashIpAddress = (ip) => {
  if (!ip || ip === 'unknown') return 'anonymous';
  const dayBucket = new Date().toISOString().slice(0, 10);
  return crypto
    .createHmac('sha256', env.analyticsIpSalt)
    .update(`${ip}:${dayBucket}`)
    .digest('hex')
    .slice(0, 32);
};

/**
 * Derive coarse device type from User-Agent without persisting full fingerprinting strings.
 */
const getDeviceCategory = (userAgent = '') => {
  const ua = userAgent.toLowerCase();
  if (!ua) return 'unknown';
  if (/bot|crawl|spider|slurp|headless/i.test(ua)) return 'bot';
  if (/tablet|ipad/i.test(ua)) return 'tablet';
  if (/mobile|android|iphone|ipod/i.test(ua)) return 'mobile';
  return 'desktop';
};

/**
 * Escape HTML special characters before interpolating user input into HTML emails.
 */
const escapeHtml = (value) => {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

module.exports = {
  getClientIp,
  hashIpAddress,
  getDeviceCategory,
  escapeHtml,
};
