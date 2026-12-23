const WebsiteSettings = require('../models/WebsiteSettings');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { recordActivity } = require('../services/activityLog.service');

const getPublicSettings = asyncHandler(async (req, res) => {
  const settings = await WebsiteSettings.findOne({ singletonKey: 'default' }).lean();

  if (!settings) {
    return sendSuccess(res, {
      message: 'Public settings fetched successfully',
      data: {
        siteTitle: '',
        maintenanceMode: { enabled: false, message: '' },
        defaultLanguage: 'en',
        timezone: 'Asia/Kolkata',
        currency: 'USD',
        theme: null,
        preloaderEnabled: true,
        customCursorEnabled: true,
        socialLinks: [],
      },
    });
  }

  return sendSuccess(res, {
    message: 'Public settings fetched successfully',
    data: {
      siteTitle: settings.siteTitle,
      maintenanceMode: {
        enabled: settings.maintenanceMode?.enabled || false,
        message: settings.maintenanceMode?.message || '',
      },
      defaultLanguage: settings.defaultLanguage,
      timezone: settings.timezone,
      currency: settings.currency,
      theme: settings.theme || null,
      preloaderEnabled: settings.preloaderEnabled !== false,
      customCursorEnabled: settings.customCursorEnabled !== false,
      socialLinks: (settings.socialLinks || []).filter((l) => l.isActive !== false),
    },
  });
});

const getAdminSettings = asyncHandler(async (req, res) => {
  let settings = await WebsiteSettings.findOne({ singletonKey: 'default' }).lean();
  if (!settings) {
    settings = await WebsiteSettings.create({ singletonKey: 'default' });
  }

  return sendSuccess(res, {
    message: 'Website settings fetched successfully',
    data: settings,
  });
});

const updateSettings = asyncHandler(async (req, res) => {
  const existing = await WebsiteSettings.findOne({ singletonKey: 'default' });
  const updated = await WebsiteSettings.findOneAndUpdate(
    { singletonKey: 'default' },
    { $set: { ...req.body, singletonKey: 'default' } },
    { new: true, upsert: true, runValidators: true }
  );

  await recordActivity({
    adminId: req.admin._id,
    action: existing ? 'UPDATE' : 'CREATE',
    module: 'settings',
    targetId: updated._id.toString(),
    targetSummary: 'Website Settings',
    details: { updatedFields: Object.keys(req.body) },
    req,
  });

  return sendSuccess(res, {
    message: 'Website settings updated successfully',
    data: updated,
  });
});

module.exports = {
  getPublicSettings,
  getAdminSettings,
  updateSettings,
};
