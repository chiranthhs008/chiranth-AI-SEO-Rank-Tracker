import asyncHandler from 'express-async-handler';
import RankRecord from '../models/RankRecord.js';
import Keyword from '../models/Keyword.js';
import Project from '../models/Project.js';
import { performRankCheck } from '../services/rankCheckService.js';

export const getRankHistory = asyncHandler(async (req, res) => {
  const { keywordId, days = 30 } = req.query;
  const filter = {};
  if (keywordId) filter.keyword = keywordId;

  const records = await RankRecord.find(filter)
    .populate('keyword', 'keyword')
    .sort({ checkedAt: -1 })
    .limit(parseInt(days) * 10);

  res.json(records);
});

export const getCurrentPositions = asyncHandler(async (req, res) => {
  const { projectId } = req.query;
  const filter = {};
  if (projectId) filter.project = projectId;

  const keywords = await Keyword.find(filter)
    .populate('project', 'domain')
    .sort({ currentPosition: 1 });
  res.json(keywords);
});

export const triggerManualCheck = asyncHandler(async (req, res) => {
  const { keywordId } = req.body;
  if (!keywordId) {
    res.status(400);
    throw new Error('keywordId is required');
  }

  const keyword = await Keyword.findById(keywordId).populate('project');
  if (!keyword) {
    res.status(404);
    throw new Error('Keyword not found');
  }

  // 429 → daily limit reached; surface a friendly message so the frontend can prompt upgrade
  try {
    const result = await performRankCheck(keywordId, { manual: true });
    res.json(result);
  } catch (error) {
    if (error.code === 'DAILY_LIMIT_REACHED') {
      res.status(429).json({ message: error.message });
      return;
    }
    res.status(500).json({ message: error.message || 'Rank check failed' });
  }
});
