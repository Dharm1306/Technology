const asyncHandler = require('./asyncHandler');
const AppError = require('./AppError');
const { sendSuccess, sendPaginated } = require('./apiResponse');
const { buildQueryOptions, paginateQuery } = require('./queryHelper');
const { ensureUniqueSlug } = require('./slugify');
const { recordActivity } = require('../services/activityLog.service');

/**
 * Create reusable public & admin CRUD handlers for standard resource modules.
 */
const createCrudController = ({
  Model,
  moduleName,
  resourceLabel,
  searchFields = [],
  allowedFilters = [],
  booleanFilters = [],
  defaultSort = 'displayOrder -createdAt',
  slugSourceField = null,
  publicFilter = {},
  populate = null,
  summaryField = 'name',
  beforeCreate = null,
  beforeUpdate = null,
}) => {
  const listPublic = asyncHandler(async (req, res) => {
    const queryOpts = buildQueryOptions(req.query, {
      searchFields,
      allowedFilters,
      booleanFilters,
      defaultSort,
    });

    const combinedFilter = { ...queryOpts.filter, ...publicFilter };
    const { items, pagination } = await paginateQuery(Model, {
      ...queryOpts,
      filter: combinedFilter,
      populate,
    });

    return sendPaginated(res, {
      message: `${resourceLabel} list fetched successfully`,
      data: items,
      pagination,
    });
  });

  const getPublicBySlugOrId = asyncHandler(async (req, res) => {
    const { identifier } = req.params;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(identifier);
    const query = isObjectId
      ? { _id: identifier, ...publicFilter }
      : { slug: identifier, ...publicFilter };

    let dbQuery = Model.findOne(query);
    if (populate) dbQuery = dbQuery.populate(populate);
    const doc = await dbQuery.lean();

    if (!doc) {
      throw new AppError(`${resourceLabel} not found`, 404, 'NOT_FOUND');
    }

    return sendSuccess(res, {
      message: `${resourceLabel} fetched successfully`,
      data: doc,
    });
  });

  const listAdmin = asyncHandler(async (req, res) => {
    const queryOpts = buildQueryOptions(req.query, {
      searchFields,
      allowedFilters,
      booleanFilters,
      defaultSort,
    });

    const { items, pagination } = await paginateQuery(Model, {
      ...queryOpts,
      populate,
    });

    return sendPaginated(res, {
      message: `${resourceLabel} list fetched successfully`,
      data: items,
      pagination,
    });
  });

  const getAdminById = asyncHandler(async (req, res) => {
    let dbQuery = Model.findById(req.params.id);
    if (populate) dbQuery = dbQuery.populate(populate);
    const doc = await dbQuery.lean();

    if (!doc) {
      throw new AppError(`${resourceLabel} not found`, 404, 'NOT_FOUND');
    }

    return sendSuccess(res, {
      message: `${resourceLabel} fetched successfully`,
      data: doc,
    });
  });

  const createAdmin = asyncHandler(async (req, res) => {
    const payload = { ...req.body };

    if (slugSourceField) {
      const slugInput = payload.slug || payload[slugSourceField];
      payload.slug = await ensureUniqueSlug(Model, slugInput);
    }

    if (beforeCreate) {
      await beforeCreate(payload, req);
    }

    const doc = await Model.create(payload);

    await recordActivity({
      adminId: req.admin._id,
      action: 'CREATE',
      module: moduleName,
      targetId: doc._id.toString(),
      targetSummary: doc[summaryField] || doc.title || doc.slug || doc._id.toString(),
      req,
    });

    return sendSuccess(res, {
      statusCode: 201,
      message: `${resourceLabel} created successfully`,
      data: doc,
    });
  });

  const updateAdmin = asyncHandler(async (req, res) => {
    const existing = await Model.findById(req.params.id);
    if (!existing) {
      throw new AppError(`${resourceLabel} not found`, 404, 'NOT_FOUND');
    }

    const payload = { ...req.body };

    if (slugSourceField && (payload.slug || payload[slugSourceField])) {
      const source = payload.slug || payload[slugSourceField];
      if (payload.slug || source !== existing[slugSourceField]) {
        payload.slug = await ensureUniqueSlug(Model, source, existing._id);
      }
    }

    if (beforeUpdate) {
      await beforeUpdate(payload, existing, req);
    }

    Object.assign(existing, payload);
    const updated = await existing.save();

    await recordActivity({
      adminId: req.admin._id,
      action: 'UPDATE',
      module: moduleName,
      targetId: updated._id.toString(),
      targetSummary:
        updated[summaryField] || updated.title || updated.slug || updated._id.toString(),
      details: { updatedFields: Object.keys(req.body) },
      req,
    });

    return sendSuccess(res, {
      message: `${resourceLabel} updated successfully`,
      data: updated,
    });
  });

  const deleteAdmin = asyncHandler(async (req, res) => {
    const deleted = await Model.findByIdAndDelete(req.params.id);
    if (!deleted) {
      throw new AppError(`${resourceLabel} not found`, 404, 'NOT_FOUND');
    }

    await recordActivity({
      adminId: req.admin._id,
      action: 'DELETE',
      module: moduleName,
      targetId: deleted._id.toString(),
      targetSummary:
        deleted[summaryField] || deleted.title || deleted.slug || deleted._id.toString(),
      req,
    });

    return sendSuccess(res, {
      message: `${resourceLabel} deleted successfully`,
      data: { id: deleted._id },
    });
  });

  return {
    listPublic,
    getPublicBySlugOrId,
    listAdmin,
    getAdminById,
    createAdmin,
    updateAdmin,
    deleteAdmin,
  };
};

module.exports = { createCrudController };
