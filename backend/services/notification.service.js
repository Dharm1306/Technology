const Notification = require('../models/Notification');

const createNotification = async ({
  type,
  title,
  message,
  relatedModel = '',
  relatedId = '',
}) =>
  Notification.create({
    type,
    title,
    message,
    relatedModel,
    relatedId: relatedId ? String(relatedId) : '',
  });

module.exports = { createNotification };
