const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { env } = require('../config/env');
const { ROLE_PERMISSIONS } = require('../config/constants');

const extractToken = (req) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  if (req.cookies && req.cookies[env.jwt.cookieName]) {
    return req.cookies[env.jwt.cookieName];
  }
  return null;
};

/**
 * Verify JWT access token, validate tokenVersion for instant logout/password-change revocation,
 * and attach req.admin.
 */
const protectAdmin = asyncHandler(async (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    throw new AppError(
      'Authentication required. Please log in.',
      401,
      'UNAUTHORIZED'
    );
  }

  const decoded = jwt.verify(token, env.jwt.secret);
  const admin = await Admin.findById(decoded.sub).select('+tokenVersion');

  if (!admin || !admin.isActive) {
    throw new AppError(
      'Admin account is inactive or no longer exists.',
      401,
      'UNAUTHORIZED'
    );
  }

  if (decoded.tokenVersion !== admin.tokenVersion) {
    throw new AppError(
      'Session has been invalidated. Please log in again.',
      401,
      'SESSION_REVOKED'
    );
  }

  req.admin = admin;
  next();
});

/**
 * Restrict route access to specific admin roles.
 */
const requireRole = (...allowedRoles) => (req, res, next) => {
  if (!req.admin) {
    return next(new AppError('Authentication required', 401, 'UNAUTHORIZED'));
  }

  if (!allowedRoles.includes(req.admin.role)) {
    return next(
      new AppError(
        'You do not have permission to perform this action',
        403,
        'FORBIDDEN'
      )
    );
  }

  return next();
};

/**
 * Check fine-grained permission derived from role and optional custom admin permissions.
 */
const requirePermission = (permission) => (req, res, next) => {
  if (!req.admin) {
    return next(new AppError('Authentication required', 401, 'UNAUTHORIZED'));
  }

  const rolePerms = ROLE_PERMISSIONS[req.admin.role] || [];
  const customPerms = Array.isArray(req.admin.permissions)
    ? req.admin.permissions
    : [];
  const effectivePerms = new Set([...rolePerms, ...customPerms]);

  if (effectivePerms.has('*') || effectivePerms.has(permission)) {
    return next();
  }

  return next(
    new AppError(
      `Missing required permission: ${permission}`,
      403,
      'FORBIDDEN'
    )
  );
};

module.exports = {
  protectAdmin,
  requireRole,
  requirePermission,
};
