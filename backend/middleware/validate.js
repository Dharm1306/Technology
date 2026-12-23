const { z } = require('zod');
const mongoose = require('mongoose');
const AppError = require('../utils/AppError');

const objectIdSchema = z
  .string()
  .refine((val) => mongoose.Types.ObjectId.isValid(val), {
    message: 'Invalid resource ID format',
  });

/**
 * Validate request body, params, and/or query against Zod schemas.
 */
const validate = (schemas = {}) => (req, res, next) => {
  try {
    if (schemas.params) {
      req.params = schemas.params.parse(req.params);
    }
    if (schemas.query) {
      req.query = schemas.query.parse(req.query);
    }
    if (schemas.body) {
      req.body = schemas.body.parse(req.body);
    }
    return next();
  } catch (err) {
    return next(err);
  }
};

/**
 * Validate that a route parameter is a valid MongoDB ObjectId.
 */
const validateObjectId = (paramName = 'id') => (req, res, next) => {
  const value = req.params[paramName];
  if (!mongoose.Types.ObjectId.isValid(value)) {
    return next(
      new AppError(
        `Invalid ${paramName} parameter`,
        400,
        'INVALID_OBJECT_ID'
      )
    );
  }
  return next();
};

module.exports = {
  validate,
  validateObjectId,
  objectIdSchema,
};
