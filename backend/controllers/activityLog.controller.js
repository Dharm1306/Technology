const ActivityLog = require('../models/ActivityLog');
const asyncHandler = require('../utils/asyncHandler');
const { sendPaginated } = require('../utils/apiResponse');
const { buildQueryOptions, paginateQuery } = require('../utils/queryHelper');

const listActivityLogs = asyncHandler(async (req, res) => {
  const queryOpts = buildQueryOptions(req.query, {
    searchFields: ['module', 'targetSummary', 'targetId'],
    allowedFilters: ['module', 'action', 'admin'],
    defaultSort: '-createdAt',
  });

  if (req.query.startDate || req.query.endDate) {
    queryOpts.filter.createdAt = {};
    if (req.query.startDate) {
      queryOpts.filter.createdAt.$gte = new Date(req.query.startDate);
    }
    if (req.query.endDate) {
      queryOpts.filter.createdAt.$lte = new Date(req.query.endDate);
    }
  }

  const { items, pagination } = await paginateQuery(ActivityLog, {
    ...queryOpts,
    populate: { path: 'admin', select: 'name email role' },
  });

  return sendPaginated(res, {
    message: 'Activity logs fetched successfully',
    data: items,
    pagination,
  });
});

module.exports = { listActivityLogs };
