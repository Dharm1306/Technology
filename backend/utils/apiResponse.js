/**
 * Send a consistent JSON success response.
 */
const sendSuccess = (
  res,
  { statusCode = 200, message = 'Success', data = null, meta = undefined } = {}
) => {
  const payload = {
    success: true,
    message,
    data,
  };

  if (meta !== undefined) {
    payload.meta = meta;
  }

  return res.status(statusCode).json(payload);
};

/**
 * Send a consistent paginated JSON response.
 */
const sendPaginated = (
  res,
  { statusCode = 200, message = 'Success', data = [], pagination } = {}
) =>
  res.status(statusCode).json({
    success: true,
    message,
    data,
    meta: { pagination },
  });

module.exports = {
  sendSuccess,
  sendPaginated,
};
