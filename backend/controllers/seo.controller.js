const SEO = require('../models/SEO');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { createCrudController } = require('../utils/crudFactory');

const baseCrud = createCrudController({
  Model: SEO,
  moduleName: 'seo',
  resourceLabel: 'SEO metadata',
  searchFields: ['pageKey', 'metaTitle', 'metaDescription', 'keywords'],
  booleanFilters: ['isActive'],
  defaultSort: 'pageKey',
  publicFilter: { isActive: true },
  summaryField: 'pageKey',
});

const getPublicSeoByPageKey = asyncHandler(async (req, res) => {
  const seo = await SEO.findOne({
    pageKey: req.params.pageKey.toLowerCase(),
    isActive: true,
  }).lean();

  if (!seo) {
    throw new AppError(
      `SEO metadata for page "${req.params.pageKey}" not found`,
      404,
      'NOT_FOUND'
    );
  }

  return sendSuccess(res, {
    message: 'SEO metadata fetched successfully',
    data: seo,
  });
});

module.exports = {
  ...baseCrud,
  getPublicSeoByPageKey,
};
