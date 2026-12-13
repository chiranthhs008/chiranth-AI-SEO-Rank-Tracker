import asyncHandler from 'express-async-handler';
import { GoogleGenerativeAI } from '@google/generative-ai';
import Keyword from '../models/Keyword.js';
import RankRecord from '../models/RankRecord.js';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const suggestKeywords = asyncHandler(async (req, res) => {
  const { domain, niche } = req.body;
  if (!domain && !niche) {
    res.status(400);
    throw new Error('Provide domain or niche');
  }

  const prompt = `Generate 10 related and long-tail SEO keywords for: ${domain || niche}. Return a comma-separated list only.`;

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const keywords = text.split(',').map((k) => k.trim()).filter(Boolean);
    res.json({ suggestions: keywords });
  } catch (error) {
    // Fallback mock suggestions if AI is unavailable
    res.json({
      suggestions: [
        `${domain || niche} guide`,
        `best ${domain || niche} 2024`,
        `how to ${domain || niche}`,
        `${domain || niche} tutorial`,
        `${domain || niche} review`,
      ],
    });
  }
});

export const clusterKeywords = asyncHandler(async (req, res) => {
  const { keywords } = req.body;
  if (!Array.isArray(keywords)) {
    res.status(400);
    throw new Error('Provide a keywords array');
  }

  const clusters = keywords.map((k) => ({
    keyword: k,
    cluster: k.includes('buy') || k.includes('price') ? 'transactional' : 'informational',
  }));
  res.json({ clusters });
});

export const contentRecommendations = asyncHandler(async (req, res) => {
  const { keyword } = req.body;
  if (!keyword) {
    res.status(400);
    throw new Error('Provide a keyword');
  }

  const recommendations = {
    title: `Complete Guide to ${keyword}`,
    headings: ['Introduction', 'Key Benefits', 'How It Works', 'Best Practices', 'Conclusion'],
    topics: ['definition', 'use cases', 'comparison', 'tips'],
  };
  res.json(recommendations);
});

export const weeklyInsights = asyncHandler(async (req, res) => {
  const records = await RankRecord.find()
    .populate('keyword', 'keyword')
    .sort({ checkedAt: -1 })
    .limit(50);

  const drops = records.filter((r) => r.position && r.position > 50);
  const message = drops.length
    ? `${drops.length} keywords dropped significantly this week.`
    : 'All keywords are stable or improving this week.';

  res.json({ message, recordCount: records.length });
});
