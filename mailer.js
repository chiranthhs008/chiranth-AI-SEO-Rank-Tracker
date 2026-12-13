import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';
import {
  rankDropHtml,
  rankDropText,
  rankGainHtml,
  rankGainText,
  testEmailHtml,
  testEmailText,
} from './emailTemplates.js';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === 'true',
  auth: process.env.SMTP_USER && process.env.SMTP_PASS
    ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    : undefined,
});

const FROM = process.env.SMTP_FROM || process.env.SMTP_USER || 'Rank Pilot <noreply@rankpilot.com>';
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

function unsubscribeUrl(userId) {
  const token = jwt.sign({ sub: userId, action: 'unsubscribe' }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
  return `${CLIENT_URL}/unsubscribe?token=${token}`;
}

export async function sendEmail({ to, subject, html, text }) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log('[mailer] SMTP not configured — skipping email:', subject);
    return { skipped: true };
  }

  return transporter.sendMail({
    from: FROM,
    to,
    subject,
    html,
    text,
  });
}

export async function sendRankDropAlert(to, userName, keyword, oldPosition, newPosition) {
  const change = oldPosition - newPosition;
  return sendEmail({
    to,
    subject: `📉 Rank Drop Alert: ${keyword}`,
    html: rankDropHtml({ userName, keyword, oldPosition, newPosition, change, unsubscribeUrl: unsubscribeUrl('') }),
    text: rankDropText({ userName, keyword, oldPosition, newPosition, change }),
  });
}

export async function sendRankGainAlert(to, userName, keyword, oldPosition, newPosition) {
  const change = oldPosition - newPosition; // negative = gain
  return sendEmail({
    to,
    subject: `📈 Rank Improvement: ${keyword}`,
    html: rankGainHtml({ userName, keyword, oldPosition, newPosition, change, unsubscribeUrl: unsubscribeUrl('') }),
    text: rankGainText({ userName, keyword, oldPosition, newPosition, change }),
  });
}

export async function sendTestAlertEmail(to, userName) {
  return sendEmail({
    to,
    subject: 'Rank Pilot — Test Alert Email',
    html: testEmailHtml({ userName }),
    text: testEmailText({ userName }),
  });
}
