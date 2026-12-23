const WebsiteSettings = require('../models/WebsiteSettings');
const { getClientIp } = require('../utils/privacy');

const EXEMPT_PUBLIC_PATHS = ['/settings', '/company', '/legal', '/homepage'];

/**
 * Enforce maintenance mode on public website routes when enabled in WebsiteSettings.
 * Exempts core status/legal endpoints and configured allowlisted IPs.
 */
const checkMaintenanceMode = async (req, res, next) => {
  try {
    const isExempt = EXEMPT_PUBLIC_PATHS.some((prefix) =>
      req.path.startsWith(prefix)
    );
    if (isExempt) return next();

    const settings = await WebsiteSettings.findOne({ singletonKey: 'default' })
      .select('maintenanceMode')
      .lean();

    if (!settings?.maintenanceMode?.enabled) {
      return next();
    }

    const clientIp = getClientIp(req);
    const allowedIPs = settings.maintenanceMode.allowedIPs || [];
    if (allowedIPs.includes(clientIp)) {
      return next();
    }

    return res.status(503).json({
      success: false,
      code: 'MAINTENANCE_MODE',
      message:
        settings.maintenanceMode.message ||
        'The website is currently undergoing scheduled maintenance. Please check back shortly.',
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = { checkMaintenanceMode };
