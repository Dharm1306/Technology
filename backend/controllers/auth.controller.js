const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess, sendPaginated } = require('../utils/apiResponse');
const { buildQueryOptions, paginateQuery } = require('../utils/queryHelper');
const { recordActivity } = require('../services/activityLog.service');
const { env } = require('../config/env');
const { ROLE_PERMISSIONS } = require('../config/constants');

const signAdminToken = (admin) =>
  jwt.sign(
    {
      sub: admin._id.toString(),
      role: admin.role,
      tokenVersion: admin.tokenVersion,
    },
    env.jwt.secret,
    { expiresIn: env.jwt.expiresIn }
  );

const buildCookieOptions = () => ({
  httpOnly: true,
  secure: env.isProduction,
  sameSite: env.isProduction ? 'none' : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

const formatAdminResponse = (admin) => {
  const rolePerms = ROLE_PERMISSIONS[admin.role] || [];
  const customPerms = admin.permissions || [];
  return {
    id: admin._id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
    permissions: Array.from(new Set([...rolePerms, ...customPerms])),
    avatar: admin.avatar,
    isActive: admin.isActive,
    lastLoginAt: admin.lastLoginAt,
    createdAt: admin.createdAt,
  };
};

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email }).select('+password +tokenVersion');
  if (!admin) {
    throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
  }

  if (!admin.isActive) {
    throw new AppError(
      'Your account has been deactivated. Contact a Super Admin.',
      403,
      'ACCOUNT_INACTIVE'
    );
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const token = signAdminToken(admin);
  res.cookie(env.jwt.cookieName, token, buildCookieOptions());

  await recordActivity({
    adminId: admin._id,
    action: 'LOGIN',
    module: 'auth',
    targetId: admin._id.toString(),
    targetSummary: admin.email,
    req,
  });

  return sendSuccess(res, {
    message: 'Logged in successfully',
    data: {
      token,
      admin: formatAdminResponse(admin),
    },
  });
});

const logout = asyncHandler(async (req, res) => {
  await Admin.findByIdAndUpdate(req.admin._id, {
    $inc: { tokenVersion: 1 },
  });

  res.clearCookie(env.jwt.cookieName, {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: env.isProduction ? 'none' : 'lax',
  });

  await recordActivity({
    adminId: req.admin._id,
    action: 'LOGOUT',
    module: 'auth',
    targetId: req.admin._id.toString(),
    targetSummary: req.admin.email,
    req,
  });

  return sendSuccess(res, {
    message: 'Logged out successfully',
  });
});

const getProfile = asyncHandler(async (req, res) =>
  sendSuccess(res, {
    message: 'Admin profile fetched successfully',
    data: formatAdminResponse(req.admin),
  })
);

const updateProfile = asyncHandler(async (req, res) => {
  const { name, avatar } = req.body;
  if (name !== undefined) req.admin.name = name;
  if (avatar !== undefined) req.admin.avatar = avatar;

  await req.admin.save();

  await recordActivity({
    adminId: req.admin._id,
    action: 'UPDATE',
    module: 'auth_profile',
    targetId: req.admin._id.toString(),
    targetSummary: req.admin.email,
    details: { updatedFields: Object.keys(req.body) },
    req,
  });

  return sendSuccess(res, {
    message: 'Admin profile updated successfully',
    data: formatAdminResponse(req.admin),
  });
});

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const admin = await Admin.findById(req.admin._id).select(
    '+password +tokenVersion'
  );
  const isMatch = await admin.comparePassword(currentPassword);
  if (!isMatch) {
    throw new AppError(
      'Current password is incorrect',
      400,
      'INVALID_CURRENT_PASSWORD'
    );
  }

  admin.password = newPassword;
  admin.tokenVersion += 1;
  await admin.save();

  const newToken = signAdminToken(admin);
  res.cookie(env.jwt.cookieName, newToken, buildCookieOptions());

  await recordActivity({
    adminId: admin._id,
    action: 'PASSWORD_CHANGE',
    module: 'auth',
    targetId: admin._id.toString(),
    targetSummary: admin.email,
    req,
  });

  return sendSuccess(res, {
    message: 'Password changed successfully',
    data: { token: newToken },
  });
});

// Super Admin only: manage team admin accounts (no public registration exists)
const listAdmins = asyncHandler(async (req, res) => {
  const queryOpts = buildQueryOptions(req.query, {
    searchFields: ['name', 'email'],
    allowedFilters: ['role'],
    booleanFilters: ['isActive'],
    defaultSort: '-createdAt',
  });

  const { items, pagination } = await paginateQuery(Admin, queryOpts);
  return sendPaginated(res, {
    message: 'Admin accounts fetched successfully',
    data: items,
    pagination,
  });
});

const createAdminUser = asyncHandler(async (req, res) => {
  const existing = await Admin.findOne({ email: req.body.email });
  if (existing) {
    throw new AppError(
      'An admin with this email already exists',
      409,
      'DUPLICATE_RESOURCE'
    );
  }

  const created = await Admin.create(req.body);

  await recordActivity({
    adminId: req.admin._id,
    action: 'CREATE',
    module: 'admin_users',
    targetId: created._id.toString(),
    targetSummary: created.email,
    details: { role: created.role },
    req,
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: 'Admin user created successfully',
    data: formatAdminResponse(created),
  });
});

const updateAdminUser = asyncHandler(async (req, res) => {
  const target = await Admin.findById(req.params.id).select('+tokenVersion');
  if (!target) {
    throw new AppError('Admin user not found', 404, 'NOT_FOUND');
  }

  if (
    target._id.toString() === req.admin._id.toString() &&
    req.body.isActive === false
  ) {
    throw new AppError(
      'You cannot deactivate your own account',
      400,
      'SELF_DEACTIVATION_FORBIDDEN'
    );
  }

  Object.assign(target, req.body);
  if (req.body.isActive === false || req.body.role) {
    target.tokenVersion += 1;
  }

  await target.save();

  await recordActivity({
    adminId: req.admin._id,
    action: 'UPDATE',
    module: 'admin_users',
    targetId: target._id.toString(),
    targetSummary: target.email,
    details: { updatedFields: Object.keys(req.body) },
    req,
  });

  return sendSuccess(res, {
    message: 'Admin user updated successfully',
    data: formatAdminResponse(target),
  });
});

module.exports = {
  login,
  logout,
  getProfile,
  updateProfile,
  changePassword,
  listAdmins,
  createAdminUser,
  updateAdminUser,
};
