const { z } = require('zod');
const { ROLES } = require('../config/constants');

const loginSchema = z.object({
  email: z.string().trim().email('Valid email address is required').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
});

const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  avatar: z
    .object({
      url: z.string().trim().url().or(z.literal('')),
      publicId: z.string().trim().optional(),
    })
    .optional(),
});

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(8, 'New password must be at least 8 characters')
      .max(128, 'New password is too long'),
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: 'New password must differ from current password',
    path: ['newPassword'],
  });

const createSubAdminSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(8).max(128),
  role: z.enum([ROLES.ADMIN, ROLES.EDITOR]).default(ROLES.EDITOR),
  permissions: z.array(z.string().trim()).optional().default([]),
});

const updateSubAdminSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  role: z.enum(Object.values(ROLES)).optional(),
  permissions: z.array(z.string().trim()).optional(),
  isActive: z.boolean().optional(),
});

module.exports = {
  loginSchema,
  updateProfileSchema,
  changePasswordSchema,
  createSubAdminSchema,
  updateSubAdminSchema,
};
