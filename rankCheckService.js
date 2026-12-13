import Keyword from '../models/Keyword.js';
import RankRecord from '../models/RankRecord.js';
import Project from '../models/Project.js';
import User from '../models/User.js';
import Subscription from '../models/Subscription.js';
import { checkSERP } from './serpService.js';
import { sendRankDropAlert, sendRankGainAlert } from '../lib/mailer.js';

async function getOrCreateSubscription(userId) {
  let subscription = await Subscription.findOne({ user: userId });
  if (!subscription) {
    subscription = await Subscription.create({ user: userId });
  }
  return subscription;
}

/** Normalise the daily counter — resets when the calendar day changes. */
async function ensureTodayCounter(subscription) {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const last = subscription.lastCheckDate ? new Date(subscription.lastCheckDate) : null;
  const sameDay =
    last &&
    last.getFullYear() === todayStart.getFullYear() &&
    last.getMonth() === todayStart.getMonth() &&
    last.getDate() === todayStart.getDate();

  if (!sameDay) {
    subscription.dailyChecksUsed = 0;
    subscription.lastCheckDate = now;
    await subscription.save();
  }
  return subscription;
}

/**
 * Perform one rank check.
 * - Calls the real SERP provider (Serper / SerpApi), falling back to mock-safe behaviour.
 * - Enforces the per-user daily check limit for BOTH manual and scheduled checks.
 * - Sends email alerts for drops/gains >= 5 positions.
 */
export async function performRankCheck(keywordId, { manual = false } = {}) {
  const keyword = await Keyword.findById(keywordId).populate('project');
  if (!keyword) throw new Error('Keyword not found');

  const project = keyword.project;
  if (!project || !project.isActive) throw new Error('Project not found or inactive');

  const ownerId = project.user;
  const subscription = await ensureTodayCounter(await getOrCreateSubscription(ownerId));

  if (subscription.dailyChecksUsed >= (subscription.checkLimit ?? 5)) {
    const err = new Error(
      `Daily check limit reached (${subscription.checkLimit} per day for your plan). Upgrade to Pro for 1000 checks/day, or try again tomorrow.`
    );
    err.code = 'DAILY_LIMIT_REACHED';
    throw err;
  }

  // Capture previous position BEFORE overwriting it
  const previousPosition = keyword.currentPosition ?? null;

  let position;
  try {
    position = await checkSERP(
      keyword.keyword,
      project.targetCountry || 'US',
      project.device || 'desktop',
      project.domain
    );
  } catch (error) {
    throw new Error(`SERP check failed: ${error.message}`);
  }

  keyword.currentPosition = position;
  keyword.lastChecked = new Date();
  if (position && (!keyword.bestPosition || position < keyword.bestPosition)) {
    keyword.bestPosition = position;
  }
  await keyword.save();

  const record = await RankRecord.create({
    keyword: keyword._id,
    project: project._id,
    position,
  });

  // Consume one daily check (manual and scheduled both count)
  subscription.dailyChecksUsed += 1;
  subscription.lastCheckDate = new Date();
  await subscription.save();

  let change = null;
  if (previousPosition !== null && position !== null) {
    change = previousPosition - position; // positive = dropped, negative = gained
  }

  // Email alerts for big moves (>= 5)
  if (previousPosition !== null && position !== null && change !== null) {
    const owner = await User.findById(ownerId).select('name email').lean();
    if (owner?.email) {
      try {
        if (change >= 5) {
          await sendRankDropAlert(owner.email, owner.name, keyword.keyword, previousPosition, position);
        } else if (change <= -5) {
          await sendRankGainAlert(owner.email, owner.name, keyword.keyword, previousPosition, position);
        }
      } catch (err) {
        console.error('Failed to send rank alert email:', err.message);
      }
    }
  }

  return {
    keyword: keyword.keyword,
    position,
    previousPosition,
    change,
    record,
    notInTop100: position === null,
    dailyChecksUsed: subscription.dailyChecksUsed,
    dailyCheckLimit: subscription.checkLimit,
    checksRemainingToday: Math.max(0, subscription.checkLimit - subscription.dailyChecksUsed),
  };
}

export async function runChecks() {
  console.log('🔄 Running scheduled rank check...');

  const due = await Keyword.find({
    $or: [
      { lastChecked: null },
      { lastChecked: { $exists: false } },
      { lastChecked: { $lt: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
    ],
  })
    .populate('project')
    .limit(200);

  if (due.length === 0) {
    console.log('No keywords due for check.');
    return;
  }

  let checked = 0;
  let skippedLimit = 0;

  for (const keyword of due) {
    if (!keyword.project?.isActive) continue;
    try {
      await performRankCheck(keyword._id, { manual: false });
      checked += 1;
    } catch (err) {
      if (err.code === 'DAILY_LIMIT_REACHED') {
        skippedLimit += 1;
      } else {
        console.error(`Failed to check "${keyword.keyword}":`, err.message);
      }
    }
  }

  console.log(
    `✅ Rank check completed: ${checked} checked, ${skippedLimit} skipped (daily limit reached)`
  );
}