const Inquiry = require('../models/Inquiry');
const EmailLog = require('../models/EmailLog');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess, sendPaginated } = require('../utils/apiResponse');
const { buildQueryOptions, paginateQuery } = require('../utils/queryHelper');
const { getClientIp, hashIpAddress } = require('../utils/privacy');
const {
  sendInquiryNotifications,
  retryInquiryEmails,
  retryEmailLog,
  sendAdminReplyEmail,
} = require('../services/email.service');
const { createNotification } = require('../services/notification.service');
const { recordActivity } = require('../services/activityLog.service');

/**
 * Public endpoint: Submit a new client inquiry.
 * Saves inquiry first, creates dashboard notification, then dispatches branded emails.
 */
const submitInquiry = asyncHandler(async (req, res) => {
  // Honeypot anti-spam check
  if (req.body.website && req.body.website.trim().length > 0) {
    throw new AppError('Spam submission detected', 400, 'SPAM_DETECTED');
  }

  const { website: _ignored, ...inquiryData } = req.body;
  const sourceIpHash = hashIpAddress(getClientIp(req));

  // 1. Always save inquiry first before sending emails
  const inquiry = await Inquiry.create({
    ...inquiryData,
    sourceIpHash,
  });

  // 2. Create real-time admin notification
  await createNotification({
    type: 'new_inquiry',
    title: `New Inquiry: ${inquiry.projectTitle}`,
    message: `${inquiry.clientName} (${inquiry.email}) requested ${inquiry.requiredService}.`,
    relatedModel: 'Inquiry',
    relatedId: inquiry._id,
  }).catch(() => {});

  // 3. Dispatch email notifications and track delivery status
  await sendInquiryNotifications(inquiry);

  const refreshed = await Inquiry.findById(inquiry._id)
    .select('_id inquiryNumber projectTitle requiredService createdAt emailDelivery')
    .lean();

  return sendSuccess(res, {
    statusCode: 201,
    message:
      'Your inquiry has been submitted successfully. We will contact you shortly.',
    data: {
      inquiryId: refreshed._id,
      inquiryNumber: refreshed.inquiryNumber,
      projectTitle: refreshed.projectTitle,
      requiredService: refreshed.requiredService,
      submittedAt: refreshed.createdAt,
      emailDelivery: {
        adminNotification: refreshed.emailDelivery?.adminNotification?.status,
        clientConfirmation: refreshed.emailDelivery?.clientConfirmation?.status,
      },
    },
  });
});

const listInquiries = asyncHandler(async (req, res) => {
  const queryOpts = buildQueryOptions(req.query, {
    searchFields: [
      'clientName',
      'email',
      'companyName',
      'projectTitle',
      'requiredService',
    ],
    allowedFilters: ['status', 'requiredService', 'contactMethod'],
    booleanFilters: ['isRead'],
    defaultSort: '-createdAt',
  });

  const { items, pagination } = await paginateQuery(Inquiry, queryOpts);

  return sendPaginated(res, {
    message: 'Client inquiries fetched successfully',
    data: items,
    pagination,
  });
});

const getInquiryById = asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.findById(req.params.id);
  if (!inquiry) {
    throw new AppError('Client inquiry not found', 404, 'NOT_FOUND');
  }

  if (!inquiry.isRead && req.query.markRead !== 'false') {
    inquiry.isRead = true;
    inquiry.readAt = new Date();
    await inquiry.save();
  }

  return sendSuccess(res, {
    message: 'Client inquiry fetched successfully',
    data: inquiry,
  });
});

const updateInquiry = asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.findById(req.params.id);
  if (!inquiry) {
    throw new AppError('Client inquiry not found', 404, 'NOT_FOUND');
  }

  const { status, adminNotes, isRead } = req.body;
  if (status !== undefined) inquiry.status = status;
  if (adminNotes !== undefined) inquiry.adminNotes = adminNotes;
  if (isRead !== undefined) {
    inquiry.isRead = isRead;
    inquiry.readAt = isRead ? inquiry.readAt || new Date() : null;
  }

  await inquiry.save();

  await recordActivity({
    adminId: req.admin._id,
    action: status !== undefined ? 'STATUS_CHANGE' : 'UPDATE',
    module: 'inquiries',
    targetId: inquiry._id.toString(),
    targetSummary: `${inquiry.projectTitle} (${inquiry.clientName})`,
    details: req.body,
    req,
  });

  return sendSuccess(res, {
    message: 'Client inquiry updated successfully',
    data: inquiry,
  });
});

const deleteInquiry = asyncHandler(async (req, res) => {
  const deleted = await Inquiry.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new AppError('Client inquiry not found', 404, 'NOT_FOUND');
  }

  await recordActivity({
    adminId: req.admin._id,
    action: 'DELETE',
    module: 'inquiries',
    targetId: deleted._id.toString(),
    targetSummary: `${deleted.projectTitle} (${deleted.clientName})`,
    req,
  });

  return sendSuccess(res, {
    message: 'Client inquiry deleted successfully',
    data: { id: deleted._id },
  });
});

const retryInquiryEmailNotifications = asyncHandler(async (req, res) => {
  const target = req.body.target || 'all';
  const result = await retryInquiryEmails(req.params.id, target);

  await recordActivity({
    adminId: req.admin._id,
    action: 'RETRY_EMAIL',
    module: 'inquiries',
    targetId: req.params.id,
    targetSummary: `Retried ${target} inquiry notifications`,
    req,
  });

  return sendSuccess(res, {
    message: 'Email notification retry processed',
    data: result,
  });
});

const listEmailLogs = asyncHandler(async (req, res) => {
  const queryOpts = buildQueryOptions(req.query, {
    searchFields: ['recipient', 'subject', 'errorMessage'],
    allowedFilters: ['status', 'type', 'provider', 'inquiry'],
    defaultSort: '-createdAt',
  });

  const { items, pagination } = await paginateQuery(EmailLog, {
    ...queryOpts,
    select: '-htmlContent',
  });

  return sendPaginated(res, {
    message: 'Email logs fetched successfully',
    data: items,
    pagination,
  });
});

const retrySingleEmailLog = asyncHandler(async (req, res) => {
  const updatedLog = await retryEmailLog(req.params.id);

  await recordActivity({
    adminId: req.admin._id,
    action: 'RETRY_EMAIL',
    module: 'email_logs',
    targetId: updatedLog._id.toString(),
    targetSummary: `${updatedLog.type} -> ${updatedLog.recipient} (${updatedLog.status})`,
    req,
  });

  return sendSuccess(res, {
    message: `Email retry completed with status: ${updatedLog.status}`,
    data: updatedLog,
  });
});

const replyToInquiry = asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.findById(req.params.id);
  if (!inquiry) {
    throw new AppError('Client inquiry not found', 404, 'NOT_FOUND');
  }

  const log = await sendAdminReplyEmail({
    inquiry,
    subject: req.body.subject,
    message: req.body.message,
    adminId: req.admin._id,
  });

  await recordActivity({
    adminId: req.admin._id,
    action: 'UPDATE',
    module: 'inquiries',
    targetId: inquiry._id.toString(),
    targetSummary: `Replied to ${inquiry.email} (${log.status})`,
    req,
  });

  return sendSuccess(res, {
    message:
      log.status === 'sent'
        ? 'Reply email sent successfully'
        : 'Reply saved, but email delivery failed. Check email configuration.',
    data: {
      emailLog: log,
      replies: inquiry.replies,
    },
  });
});

module.exports = {
  submitInquiry,
  listInquiries,
  getInquiryById,
  updateInquiry,
  deleteInquiry,
  retryInquiryEmailNotifications,
  replyToInquiry,
  listEmailLogs,
  retrySingleEmailLog,
};
