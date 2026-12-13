import asyncHandler from 'express-async-handler';
import Subscription from '../models/Subscription.js';

export const dailyCheckLimitMiddleware = asyncHandler(async (req, res, next) => {
  const subscription = await Subscription.findOne({ user: req.user._id });

  const checkLimit = subscription?.checkLimit ?? 5;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

  // Reset counter if it's a new day
  if (
    !subscription?.lastCheckDate ||
    new Date(subscription.lastCheckDate).getTime() !== today
  ) {
    subscription.dailyChecksUsed = 0;
    subscription.lastCheckDate = now;
    await subscription.save();
  }

  if (subscription.dailyChecksUsed >= checkLimit) {
    res.status(429);
    throw new Error(
      `Daily check limit reached (${checkLimit} per day). Upgrade your plan or try again tomorrow.`
    );
  }

  // Attach for the route/controller to increment after a successful check
  req.subscription = subscription;
  next();
});

export const incrementDailyCheck = async (subscription) => {
  if (!subscription) return;
  subscription.dailyChecksUsed += 1;
  await subscription.save();
};
