const AboutSection = require('../models/AboutSection');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { recordActivity } = require('../services/activityLog.service');

const getPublicAbout = asyncHandler(async (req, res) => {
  const about = await AboutSection.findOne({
    singletonKey: 'default',
    isActive: true,
  }).lean();

  return sendSuccess(res, {
    message: 'About section fetched successfully',
    data: about || null,
  });
});

const getAdminAbout = asyncHandler(async (req, res) => {
  const about = await AboutSection.findOne({ singletonKey: 'default' }).lean();
  return sendSuccess(res, {
    message: 'About section fetched successfully',
    data: about || null,
  });
});

const upsertAbout = asyncHandler(async (req, res) => {
  const existing = await AboutSection.findOne({ singletonKey: 'default' });
  const about = await AboutSection.findOneAndUpdate(
    { singletonKey: 'default' },
    { $set: { ...req.body, singletonKey: 'default' } },
    { new: true, upsert: true, runValidators: true }
  );

  await recordActivity({
    adminId: req.admin._id,
    action: existing ? 'UPDATE' : 'CREATE',
    module: 'about',
    targetId: about._id.toString(),
    targetSummary: about.heading,
    details: { updatedFields: Object.keys(req.body) },
    req,
  });

  return sendSuccess(res, {
    message: 'About section saved successfully',
    data: about,
  });
});

module.exports = {
  getPublicAbout,
  getAdminAbout,
  upsertAbout,
};
