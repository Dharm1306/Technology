const Notification = require('../models/Notification');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess, sendPaginated } = require('../utils/apiResponse');
const { buildQueryOptions, paginateQuery } = require('../utils/queryHelper');

const listNotifications = asyncHandler(async (req, res) => {
  const queryOpts = buildQueryOptions(req.query, {
    searchFields: ['title', 'message'],
    allowedFilters: ['type'],
    booleanFilters: ['isRead'],
    defaultSort: '-createdAt',
  });

  const [{ items, pagination }, unreadCount] = await Promise.all([
    paginateQuery(Notification, queryOpts),
    Notification.countDocuments({ isRead: false }),
  ]);

  return res.status(200).json({
    success: true,
    message: 'Notifications fetched successfully',
    data: items,
    meta: { pagination, unreadCount },
  });
});

const markNotificationRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        isRead: true,
        readAt: new Date(),
        readBy: req.admin._id,
      },
    },
    { new: true }
  );

  if (!notification) {
    throw new AppError('Notification not found', 404, 'NOT_FOUND');
  }

  return sendSuccess(res, {
    message: 'Notification marked as read',
    data: notification,
  });
});

const markAllNotificationsRead = asyncHandler(async (req, res) => {
  const result = await Notification.updateMany(
    { isRead: false },
    {
      $set: {
        isRead: true,
        readAt: new Date(),
        readBy: req.admin._id,
      },
    }
  );

  return sendSuccess(res, {
    message: 'All notifications marked as read',
    data: { modifiedCount: result.modifiedCount },
  });
});

const deleteNotification = asyncHandler(async (req, res) => {
  const deleted = await Notification.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new AppError('Notification not found', 404, 'NOT_FOUND');
  }

  return sendSuccess(res, {
    message: 'Notification deleted successfully',
    data: { id: deleted._id },
  });
});

module.exports = {
  listNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification,
};
