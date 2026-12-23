const ActivityLog = require('../models/ActivityLog');
const { getClientIp, hashIpAddress } = require('../utils/privacy');

/**
 * Persist an immutable admin audit trail record. Never throws to avoid blocking primary operations
 * if logging itself experiences a transient issue, though errors are logged in non-test mode.
 */
const recordActivity = async ({
  adminId,
  action,
  module,
  targetId = '',
  targetSummary = '',
  details = null,
  req = null,
}) => {
  if (!adminId) return null;

  try {
    const ipHash = req ? hashIpAddress(getClientIp(req)) : '';
    const userAgent = req ? String(req.headers['user-agent'] || '').slice(0, 300) : '';

    return await ActivityLog.create({
      admin: adminId,
      action,
      module,
      targetId: targetId ? String(targetId) : '',
      targetSummary: targetSummary ? String(targetSummary).slice(0, 250) : '',
      details,
      ipHash,
      userAgent,
    });
  } catch (err) {
    if (process.env.NODE_ENV !== 'test') {
      // eslint-disable-next-line no-console
      console.error('[ActivityLog] Failed to write activity log:', err.message);
    }
    return null;
  }
};

module.exports = { recordActivity };
