const { escapeHtml } = require('../../utils/privacy');
const { env } = require('../../config/env');

const getBrandContext = (company = null) => ({
  name: company?.companyName || env.email.fromName || 'Agency',
  tagline: company?.tagline || '',
  logoUrl: company?.logo?.url || '',
  email: company?.contact?.email || env.email.fromEmail || '',
  phone: company?.contact?.phone || '',
  websiteUrl: company?.contact?.websiteUrl || '',
});

const wrapEmailLayout = ({ brand, heading, bodyHtml }) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(heading)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f6f9;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f6f9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:10px;overflow:hidden;border:1px solid #e5e7eb;">
          <tr>
            <td style="background:#0f172a;padding:24px 28px;text-align:left;">
              ${
                brand.logoUrl
                  ? `<img src="${escapeHtml(brand.logoUrl)}" alt="${escapeHtml(brand.name)}" style="max-height:40px;margin-bottom:8px;display:block;" />`
                  : ''
              }
              <h1 style="margin:0;color:#ffffff;font-size:20px;font-weight:700;letter-spacing:0.5px;">${escapeHtml(brand.name)}</h1>
              ${
                brand.tagline
                  ? `<p style="margin:4px 0 0;color:#94a3b8;font-size:12px;">${escapeHtml(brand.tagline)}</p>`
                  : ''
              }
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <h2 style="margin:0 0 16px;font-size:18px;color:#0f172a;">${escapeHtml(heading)}</h2>
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="background:#f8fafc;padding:18px 28px;border-top:1px solid #e5e7eb;font-size:12px;color:#64748b;">
              <p style="margin:0;">${escapeHtml(brand.name)}${brand.email ? ` &bull; ${escapeHtml(brand.email)}` : ''}${brand.phone ? ` &bull; ${escapeHtml(brand.phone)}` : ''}</p>
              ${
                brand.websiteUrl
                  ? `<p style="margin:4px 0 0;"><a href="${escapeHtml(brand.websiteUrl)}" style="color:#2563eb;text-decoration:none;">${escapeHtml(brand.websiteUrl)}</a></p>`
                  : ''
              }
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

const renderRow = (label, value) => {
  if (!value) return '';
  return `<tr>
    <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;width:170px;color:#374151;vertical-align:top;">${escapeHtml(label)}</td>
    <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#111827;">${escapeHtml(value)}</td>
  </tr>`;
};

const buildAdminInquiryEmail = ({ inquiry, company }) => {
  const brand = getBrandContext(company);
  const subject = `New Client Inquiry: ${inquiry.projectTitle} (${inquiry.clientName})`;

  const bodyHtml = `
    <p style="margin:0 0 16px;line-height:1.6;">A new client project inquiry has been submitted through your website.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e5e7eb;border-radius:6px;border-collapse:collapse;margin-bottom:20px;font-size:14px;">
      ${renderRow('Client Name', inquiry.clientName)}
      ${renderRow('Email', inquiry.email)}
      ${renderRow('Phone', inquiry.phone)}
      ${renderRow('Company', inquiry.companyName)}
      ${renderRow('Required Service', inquiry.requiredService)}
      ${renderRow('Project Title', inquiry.projectTitle)}
      ${renderRow('Budget', inquiry.budget)}
      ${renderRow('Deadline', inquiry.deadline)}
      ${renderRow('Preferred Contact', inquiry.contactMethod)}
      ${renderRow('Reference URL', inquiry.referenceUrl)}
    </table>
    <div style="background:#f8fafc;border:1px solid #e5e7eb;border-radius:6px;padding:14px 16px;">
      <p style="margin:0 0 6px;font-size:13px;font-weight:600;color:#374151;">Project Description</p>
      <p style="margin:0;font-size:14px;line-height:1.6;white-space:pre-line;">${escapeHtml(inquiry.projectDescription)}</p>
    </div>
  `;

  return {
    subject,
    html: wrapEmailLayout({
      brand,
      heading: 'New Client Inquiry Received',
      bodyHtml,
    }),
  };
};

const buildClientConfirmationEmail = ({ inquiry, company }) => {
  const brand = getBrandContext(company);
  const subject = `We received your inquiry: ${inquiry.projectTitle}`;

  const bodyHtml = `
    <p style="margin:0 0 14px;line-height:1.6;">Hi ${escapeHtml(inquiry.clientName)},</p>
    <p style="margin:0 0 16px;line-height:1.6;">
      Thank you for reaching out to <strong>${escapeHtml(brand.name)}</strong>. We have received your inquiry regarding
      <strong>${escapeHtml(inquiry.projectTitle)}</strong> (${escapeHtml(inquiry.requiredService)}) and our team will review your requirements shortly.
    </p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e5e7eb;border-radius:6px;border-collapse:collapse;margin-bottom:20px;font-size:14px;">
      ${renderRow('Reference ID', String(inquiry._id))}
      ${renderRow('Service', inquiry.requiredService)}
      ${renderRow('Project Title', inquiry.projectTitle)}
      ${renderRow('Budget', inquiry.budget)}
      ${renderRow('Target Deadline', inquiry.deadline)}
    </table>
    <p style="margin:0;line-height:1.6;color:#4b5563;">
      If you need to share additional details, simply reply to this email${brand.email ? ` or contact us at ${escapeHtml(brand.email)}` : ''}.
    </p>
  `;

  return {
    subject,
    html: wrapEmailLayout({
      brand,
      heading: 'Thank You for Your Inquiry',
      bodyHtml,
    }),
  };
};

module.exports = {
  buildAdminInquiryEmail,
  buildClientConfirmationEmail,
};
