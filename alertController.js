import asyncHandler from 'express-async-handler';
import Alert from '../models/Alert.js';
import User from '../models/User.js';
import { sendTestAlertEmail } from '../lib/mailer.js';

export const getAlerts = asyncHandler(async (req, res) => {
  const alerts = await Alert.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(alerts);
});

export const markRead = asyncHandler(async (req, res) => {
  const alert = await Alert.findByIdAndUpdate(
    req.params.id,
    { read: true },
    { new: true }
  );
  if (!alert) {
    res.status(404);
    throw new Error('Alert not found');
  }
  res.json(alert);
});

export const sendTestAlert = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user || !user.email) {
    res.status(404);
    throw new Error('User email not found');
  }

  try {
    await sendTestAlertEmail(user.email, user.name);
    res.json({ message: `Test email sent to ${user.email}` });
  } catch (error) {
    console.error('Test email failed:', error);
    res.status(500).json({ message: 'Failed to send test email', error: error.message });
  }
});
