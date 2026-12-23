const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const parseBoolean = (val) => {
  if (val === true || val === 'true' || val === '1') return true;
  if (val === false || val === 'false' || val === '0') return false;
  return undefined;
};

/**
 * Build Mongoose filter, sort, and pagination parameters from req.query.
 */
const buildQueryOptions = (
  query = {},
  {
    searchFields = [],
    allowedFilters = [],
    booleanFilters = [],
    defaultSort = '-createdAt',
    maxLimit = 100,
    defaultLimit = 12,
  } = {}
) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const rawLimit = parseInt(query.limit, 10) || defaultLimit;
  const limit = Math.min(Math.max(1, rawLimit), maxLimit);
  const skip = (page - 1) * limit;

  const filter = {};

  for (const field of allowedFilters) {
    if (query[field] !== undefined && query[field] !== '') {
      filter[field] = query[field];
    }
  }

  for (const field of booleanFilters) {
    const parsed = parseBoolean(query[field]);
    if (parsed !== undefined) {
      filter[field] = parsed;
    }
  }

  if (query.search && typeof query.search === 'string' && searchFields.length) {
    const trimmed = query.search.trim();
    if (trimmed) {
      const regex = new RegExp(escapeRegExp(trimmed), 'i');
      filter.$or = searchFields.map((field) => ({ [field]: regex }));
    }
  }

  let sort = defaultSort;
  if (query.sort && typeof query.sort === 'string') {
    sort = query.sort
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .join(' ');
  } else if (query.sortBy) {
    const order = query.sortOrder === 'asc' ? '' : '-';
    sort = `${order}${query.sortBy}`;
  }

  return { filter, sort, page, limit, skip };
};

/**
 * Execute a paginated Mongoose query and return items alongside pagination metadata.
 */
const paginateQuery = async (
  Model,
  {
    filter = {},
    sort = '-createdAt',
    page = 1,
    limit = 12,
    skip = 0,
    populate = null,
    select = null,
    lean = true,
  } = {}
) => {
  let dbQuery = Model.find(filter).sort(sort).skip(skip).limit(limit);

  if (select) dbQuery = dbQuery.select(select);
  if (populate) dbQuery = dbQuery.populate(populate);
  if (lean) dbQuery = dbQuery.lean();

  const [items, total] = await Promise.all([
    dbQuery.exec(),
    Model.countDocuments(filter),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };
};

module.exports = {
  escapeRegExp,
  parseBoolean,
  buildQueryOptions,
  paginateQuery,
};
