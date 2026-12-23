const nodemailer = require('nodemailer');
const { env } = require('./env');

const isSmtpConfigured = () =>
  Boolean(env.email.smtp.host && env.email.smtp.user && env.email.smtp.pass);

const isResendConfigured = () => Boolean(env.email.resendApiKey);

const createNodemailerTransporter = () => {
  if (!isSmtpConfigured()) {
    return null;
  }

  return nodemailer.createTransport({
    host: env.email.smtp.host,
    port: env.email.smtp.port,
    secure: env.email.smtp.secure,
    auth: {
      user: env.email.smtp.user,
      pass: env.email.smtp.pass,
    },
  });
};

module.exports = {
  isSmtpConfigured,
  isResendConfigured,
  createNodemailerTransporter,
};
