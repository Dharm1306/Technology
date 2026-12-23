const express = require('express');
const AppError = require('../utils/AppError');
const authController = require('../controllers/auth.controller');
const { protectAdmin, requireRole } = require('../middleware/auth');
const { validate, validateObjectId } = require('../middleware/validate');
const { authLimiter } = require('../middleware/rateLimiter');
const { ROLES } = require('../config/constants');
const {
  loginSchema,
  updateProfileSchema,
  changePasswordSchema,
  createSubAdminSchema,
  updateSubAdminSchema,
} = require('../validators/auth.validator');

const router = express.Router();

// Authentication routes (No public admin registration route)
router.post(
  '/login',
  authLimiter,
  validate({ body: loginSchema }),
  authController.login
);
router.post('/logout', protectAdmin, authController.logout);
router.get('/me', protectAdmin, authController.getProfile);
router.patch(
  '/me',
  protectAdmin,
  validate({ body: updateProfileSchema }),
  authController.updateProfile
);
router.patch(
  '/change-password',
  protectAdmin,
  validate({ body: changePasswordSchema }),
  authController.changePassword
);

// Super Admin team access management
router.get(
  '/users',
  protectAdmin,
  requireRole(ROLES.SUPER_ADMIN),
  authController.listAdmins
);
router.post(
  '/users',
  protectAdmin,
  requireRole(ROLES.SUPER_ADMIN),
  validate({ body: createSubAdminSchema }),
  authController.createAdminUser
);
router.patch(
  '/users/:id',
  protectAdmin,
  requireRole(ROLES.SUPER_ADMIN),
  validateObjectId('id'),
  validate({ body: updateSubAdminSchema }),
  authController.updateAdminUser
);

router.use((req, res, next) =>
  next(
    new AppError(
      `Route ${req.method} ${req.originalUrl} not found`,
      404,
      'ROUTE_NOT_FOUND'
    )
  )
);

module.exports = router;
