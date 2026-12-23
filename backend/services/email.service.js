const EmailLog = require('../models/EmailLog');
const Company = require('../models/Company');
const WebsiteSettings = require('../models/WebsiteSettings');
const Inquiry = require('../models/Inquiry');
const AppError = require('../utils/AppError');
const { env } = require('../config/env');
const {
  createNodemailerTransporter,
  isSmtpConfigured,
  isResendConfigured,
} = require('../config/email');
const {
  buildAdminInquiryEmail,
  buildClientConfirmationEmail,
} = require('../templates/emails/inquiryTemplates');
const { createNotification } = require('./notification.service');

const sendViaNodemailer = async ({ from, to, subject, html, replyTo }) => {
  const transporter = createNodemailerTransporter();
  if (!transporter) {
    throw new Error(
      'SMTP credentials are not configured (SMTP_HOST, SMTP_USER, SMTP_PASS)'
    );
  }

  const info = await transporter.sendMail({
    from,
    to,
    subject,
    html,
    ...(replyTo ? { replyTo } : {}),
  });

  return info.messageId || '';
};

const sendViaResend = async ({ from, to, subject, html, replyTo }) => {
  if (!isResendConfigured()) {
    throw new Error('RESEND_API_KEY is not configured');
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.email.resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      payload.message || `Resend API error (${response.status})`
    );
  }

  return payload.id || '';
};

const dispatchEmail = async ({ to, subject, html, replyTo = '', company }) => {
  const senderName =
    company?.companyName || env.email.fromName || 'Agency Notifications';
  const senderEmail = company?.contact?.email || env.email.fromEmail;
  const from = `${senderName} <${senderEmail}>`;
  const provider = env.email.provider === 'resend' ? 'resend' : 'nodemailer';

  if (provider === 'resend') {
    const messageId = await sendViaResend({ from, to, subject, html, replyTo });
    return { provider, messageId };
  }

  const messageId = await sendViaNodemailer({ from, to, subject, html, replyTo });
  return { provider, messageId };
};

const isProviderConfigured = () =>
  env.email.provider === 'resend' ? isResendConfigured() : isSmtpConfigured();

const syncInquiryEmailState = async (inquiryId, type, statusData) => {
  if (!inquiryId) return;
  const field =
    type === 'admin_inquiry_alert'
      ? 'emailDelivery.adminNotification'
      : 'emailDelivery.clientConfirmation';

  await Inquiry.findByIdAndUpdate(inquiryId, {
    $set: { [field]: statusData },
  });
};

const sendAndTrackEmail = async ({
  inquiryId = null,
  type,
  recipient,
  subject,
  html,
  replyTo = '',
  company = null,
  existingLog = null,
}) => {
  const provider = env.email.provider === 'resend' ? 'resend' : 'nodemailer';
  const now = new Date();

  const log =
    existingLog ||
    (await EmailLog.create({
      inquiry: inquiryId,
      type,
      provider,
      recipient,
      subject,
      htmlContent: html,
      status: 'pending',
      attempts: 0,
    }));

  log.attempts += 1;
  log.lastAttemptAt = now;
  log.provider = provider;

  try {
    if (env.isTest && !isProviderConfigured()) {
      // In unit/integration tests without live credentials, only fail if explicitly requested
      throw new Error('Email provider not configured in test environment');
    }

    const result = await dispatchEmail({
      to: recipient,
      subject,
      html,
      replyTo,
      company,
    });

    log.status = 'sent';
    log.providerMessageId = result.messageId || '';
    log.errorMessage = '';
    log.sentAt = new Date();
    await log.save();

    await syncInquiryEmailState(inquiryId, type, {
      status: 'sent',
      attempts: log.attempts,
      lastAttemptAt: log.lastAttemptAt,
      sentAt: log.sentAt,
      providerMessageId: log.providerMessageId,
      errorMessage: '',
    });

    return log;
  } catch (err) {
    log.status = 'failed';
    log.errorMessage = err.message || 'Unknown email delivery error';
    await log.save();

    await syncInquiryEmailState(inquiryId, type, {
      status: 'failed',
      attempts: log.attempts,
      lastAttemptAt: log.lastAttemptAt,
      sentAt: null,
      providerMessageId: '',
      errorMessage: log.errorMessage,
    });

    if (inquiryId) {
      await createNotification({
        type: 'email_failed',
        title: 'Inquiry Email Delivery Failed',
        message: `Failed to send ${type} to ${recipient}: ${log.errorMessage}`,
        relatedModel: 'Inquiry',
        relatedId: inquiryId,
      }).catch(() => {});
    }

    return log;
  }
};

/**
 * Send admin alert and client confirmation emails for a newly saved inquiry.
 * Inquiry is ALWAYS persisted before calling this function.
 */
const sendInquiryNotifications = async (inquiry) => {
  const [company, settings] = await Promise.all([
    Company.findOne({ singletonKey: 'default' }).lean(),
    WebsiteSettings.findOne({ singletonKey: 'default' }).lean(),
  ]);

  const notifyAdmin = settings?.notifications?.notifyAdminOnInquiry ?? true;
  const sendClient = settings?.notifications?.sendClientConfirmation ?? true;

  const adminRecipients = Array.from(
    new Set(
      [
        ...(settings?.notifications?.adminEmails || []),
        company?.contact?.email,
        env.email.adminNotificationEmail,
      ].filter(Boolean)
    )
  );

  const results = {
    adminNotification: null,
    clientConfirmation: null,
  };

  if (notifyAdmin && adminRecipients.length > 0) {
    const adminTemplate = buildAdminInquiryEmail({ inquiry, company });
    results.adminNotification = await sendAndTrackEmail({
      inquiryId: inquiry._id,
      type: 'admin_inquiry_alert',
      recipient: adminRecipients.join(','),
      subject: adminTemplate.subject,
      html: adminTemplate.html,
      replyTo: inquiry.email,
      company,
    });
  } else {
    await syncInquiryEmailState(inquiry._id, 'admin_inquiry_alert', {
      status: 'skipped',
      attempts: 0,
      lastAttemptAt: new Date(),
      errorMessage: notifyAdmin
        ? 'No admin notification email configured'
        : 'Disabled in website settings',
    });
  }

  if (sendClient && inquiry.email) {
    const clientTemplate = buildClientConfirmationEmail({ inquiry, company });
    results.clientConfirmation = await sendAndTrackEmail({
      inquiryId: inquiry._id,
      type: 'client_inquiry_confirmation',
      recipient: inquiry.email,
      subject: clientTemplate.subject,
      html: clientTemplate.html,
      replyTo: company?.contact?.email || env.email.fromEmail,
      company,
    });
  } else {
    await syncInquiryEmailState(inquiry._id, 'client_inquiry_confirmation', {
      status: 'skipped',
      attempts: 0,
      lastAttemptAt: new Date(),
      errorMessage: 'Disabled in website settings',
    });
  }

  return results;
};

const retryEmailLog = async (emailLogId) => {
  const log = await EmailLog.findById(emailLogId);
  if (!log) {
    throw new AppError('Email log record not found', 404, 'NOT_FOUND');
  }

  const company = await Company.findOne({ singletonKey: 'default' }).lean();
  return sendAndTrackEmail({
    inquiryId: log.inquiry,
    type: log.type,
    recipient: log.recipient,
    subject: log.subject,
    html: log.htmlContent,
    company,
    existingLog: log,
  });
};

const retryInquiryEmails = async (inquiryId, target = 'all') => {
  const inquiry = await Inquiry.findById(inquiryId);
  if (!inquiry) {
    throw new AppError('Client inquiry not found', 404, 'NOT_FOUND');
  }

  const types =
    target === 'admin'
      ? ['admin_inquiry_alert']
      : target === 'client'
        ? ['client_inquiry_confirmation']
        : ['admin_inquiry_alert', 'client_inquiry_confirmation'];

  const logs = await EmailLog.find({
    inquiry: inquiry._id,
    type: { $in: types },
    status: 'failed',
  });

  if (logs.length === 0) {
    return sendInquiryNotifications(inquiry);
  }

  const company = await Company.findOne({ singletonKey: 'default' }).lean();
  const retried = [];
  for (const log of logs) {
    const updated = await sendAndTrackEmail({
      inquiryId: inquiry._id,
      type: log.type,
      recipient: log.recipient,
      subject: log.subject,
      html: log.htmlContent,
      company,
      existingLog: log,
    });
    retried.push(updated);
  }

  return retried;
};

const sendAdminReplyEmail = async ({ inquiry, subject, message, adminId }) => {
  const company = await Company.findOne({ singletonKey: 'default' }).lean();
  const brandName = company?.companyName || env.email.fromName || 'Agency';
  const safeMessage = String(message || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br/>');
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:8px;">
      <h2 style="margin:0 0 12px;color:#0f172a;">${brandName}</h2>
      <p style="font-size:14px;color:#334155;line-height:1.6;">Hi ${String(inquiry.clientName).replace(/</g, '&lt;')},</p>
      <div style="font-size:14px;color:#111827;line-height:1.65;margin:16px 0;">${safeMessage}</div>
      <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0;"/>
      <p style="font-size:12px;color:#64748b;">Ref: ${inquiry.inquiryNumber || inquiry._id} &bull; ${inquiry.projectTitle}</p>
    </div>
  `;

  const log = await sendAndTrackEmail({
    inquiryId: inquiry._id,
    type: 'custom',
    recipient: inquiry.email,
    subject,
    html,
    replyTo: company?.contact?.email || env.email.fromEmail,
    company,
  });

  inquiry.replies.push({
    subject,
    message,
    sentBy: adminId || null,
    sentAt: new Date(),
    status: log.status === 'sent' ? 'sent' : 'failed',
    errorMessage: log.errorMessage || '',
  });
  await inquiry.save();

  return log;
};

module.exports = {
  dispatchEmail,
  sendAndTrackEmail,
  sendInquiryNotifications,
  retryEmailLog,
  retryInquiryEmails,
  sendAdminReplyEmail,
};
