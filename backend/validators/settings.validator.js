const { z } = require('zod');
const { optionalUrlSchema } = require('./common.validator');

const updateSettingsSchema = z.object({
  siteTitle: z.string().trim().max(150).optional(),
  notifications: z
    .object({
      notifyAdminOnInquiry: z.boolean().optional(),
      sendClientConfirmation: z.boolean().optional(),
      adminEmails: z.array(z.string().trim().email().toLowerCase()).optional(),
    })
    .optional(),
  maintenanceMode: z
    .object({
      enabled: z.boolean().optional(),
      message: z.string().trim().max(500).optional(),
      allowedIPs: z.array(z.string().trim()).optional(),
    })
    .optional(),
  defaultLanguage: z.string().trim().min(2).max(10).optional(),
  timezone: z.string().trim().min(2).max(100).optional(),
  currency: z.string().trim().min(3).max(5).toUpperCase().optional(),
  theme: z
    .object({
      primaryBg: z.string().trim().max(30).optional(),
      secondaryBg: z.string().trim().max(30).optional(),
      cardBg: z.string().trim().max(30).optional(),
      primaryText: z.string().trim().max(30).optional(),
      secondaryText: z.string().trim().max(30).optional(),
      primaryAccent: z.string().trim().max(30).optional(),
      secondaryAccent: z.string().trim().max(30).optional(),
      borderColor: z.string().trim().max(30).optional(),
      headingFont: z.string().trim().max(60).optional(),
      bodyFont: z.string().trim().max(60).optional(),
      accentFont: z.string().trim().max(60).optional(),
    })
    .optional(),
  preloaderEnabled: z.boolean().optional(),
  customCursorEnabled: z.boolean().optional(),
  socialLinks: z
    .array(
      z.object({
        platform: z.string().trim().min(1).max(60),
        url: optionalUrlSchema,
        isActive: z.boolean().optional().default(true),
      })
    )
    .optional(),
});

module.exports = { updateSettingsSchema };
