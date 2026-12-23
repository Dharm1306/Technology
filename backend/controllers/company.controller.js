const Company = require('../models/Company');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { recordActivity } = require('../services/activityLog.service');

const getPublicCompany = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ singletonKey: 'default' }).lean();
  if (!company) {
    return sendSuccess(res, {
      message: 'Company information has not been configured yet',
      data: null,
    });
  }

  const filtered = {
    ...company,
    socialLinks: (company.socialLinks || []).filter((s) => s.isActive !== false),
  };

  return sendSuccess(res, {
    message: 'Company information fetched successfully',
    data: filtered,
  });
});

const getAdminCompany = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ singletonKey: 'default' }).lean();
  return sendSuccess(res, {
    message: 'Company information fetched successfully',
    data: company || null,
  });
});

const upsertCompany = asyncHandler(async (req, res) => {
  const existing = await Company.findOne({ singletonKey: 'default' });
  const company = await Company.findOneAndUpdate(
    { singletonKey: 'default' },
    { $set: { ...req.body, singletonKey: 'default' } },
    { new: true, upsert: true, runValidators: true }
  );

  if (!company) {
    throw new AppError('Failed to save company information', 500);
  }

  await recordActivity({
    adminId: req.admin._id,
    action: existing ? 'UPDATE' : 'CREATE',
    module: 'company',
    targetId: company._id.toString(),
    targetSummary: company.companyName,
    details: { updatedFields: Object.keys(req.body) },
    req,
  });

  return sendSuccess(res, {
    message: 'Company information saved successfully',
    data: company,
  });
});

module.exports = {
  getPublicCompany,
  getAdminCompany,
  upsertCompany,
};
