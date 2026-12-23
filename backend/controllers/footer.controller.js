const Footer = require('../models/Footer');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { recordActivity } = require('../services/activityLog.service');

const getPublicFooter = asyncHandler(async (req, res) => {
  const footer = await Footer.findOne({ singletonKey: 'default' }).lean();
  return sendSuccess(res, {
    message: 'Footer fetched successfully',
    data: footer || null,
  });
});

const getAdminFooter = asyncHandler(async (req, res) => {
  const footer = await Footer.findOne({ singletonKey: 'default' }).lean();
  return sendSuccess(res, {
    message: 'Footer fetched successfully',
    data: footer || null,
  });
});

const upsertFooter = asyncHandler(async (req, res) => {
  const existing = await Footer.findOne({ singletonKey: 'default' });
  const footer = await Footer.findOneAndUpdate(
    { singletonKey: 'default' },
    { $set: { ...req.body, singletonKey: 'default' } },
    { new: true, upsert: true, runValidators: true }
  );

  await recordActivity({
    adminId: req.admin._id,
    action: existing ? 'UPDATE' : 'CREATE',
    module: 'footer',
    targetId: footer._id.toString(),
    targetSummary: footer.heading || 'Footer',
    details: { updatedFields: Object.keys(req.body) },
    req,
  });

  return sendSuccess(res, {
    message: 'Footer saved successfully',
    data: footer,
  });
});

module.exports = {
  getPublicFooter,
  getAdminFooter,
  upsertFooter,
};
