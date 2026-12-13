import asyncHandler from 'express-async-handler';
import Keyword from '../models/Keyword.js';
import Project from '../models/Project.js';
import Subscription from '../models/Subscription.js';

export const addKeyword = asyncHandler(async (req, res) => {
  const { project, keyword } = req.body;

  const proj = await Project.findById(project);
  if (!proj || proj.user.toString() !== req.user._id.toString()) {
    res.status(404);
    throw new Error('Project not found');
  }

  const sub = await Subscription.findOne({ user: req.user._id });
  const count = await Keyword.countDocuments({ project });
  if (sub && sub.plan === 'free' && count >= sub.keywordLimit) {
    res.status(403);
    throw new Error('Keyword limit reached for your plan');
  }

  const existing = await Keyword.findOne({ project, keyword: keyword.trim() });
  if (existing) {
    res.status(400);
    throw new Error('Keyword already exists in this project');
  }

  const newKeyword = await Keyword.create({
    project,
    keyword: keyword.trim(),
  });

  res.status(201).json(newKeyword);
});

export const bulkImportKeywords = asyncHandler(async (req, res) => {
  const { project, keywords } = req.body;
  if (!Array.isArray(keywords) || keywords.length === 0) {
    res.status(400);
    throw new Error('Provide a keywords array');
  }

  const proj = await Project.findById(project);
  if (!proj || proj.user.toString() !== req.user._id.toString()) {
    res.status(404);
    throw new Error('Project not found');
  }

  const docs = keywords.map((k) => ({
    project,
    keyword: k.trim(),
  }));

  const inserted = await Keyword.insertMany(docs, { ordered: false });
  res.status(201).json({ imported: inserted.length, keywords: inserted });
});

export const getKeywords = asyncHandler(async (req, res) => {
  const { project } = req.query;
  const filter = project ? { project } : {};
  const keywords = await Keyword.find(filter).sort({ createdAt: -1 });
  res.json(keywords);
});

export const updateKeyword = asyncHandler(async (req, res) => {
  const keyword = await Keyword.findById(req.params.id);
  if (!keyword) {
    res.status(404);
    throw new Error('Keyword not found');
  }

  const proj = await Project.findById(keyword.project);
  if (!proj || proj.user.toString() !== req.user._id.toString()) {
    res.status(404);
    throw new Error('Keyword not found');
  }

  if (req.body.keyword) keyword.keyword = req.body.keyword.trim();
  if (req.body.cluster) keyword.cluster = req.body.cluster;
  if (req.body.intent) keyword.intent = req.body.intent;

  const updated = await keyword.save();
  res.json(updated);
});

export const deleteKeyword = asyncHandler(async (req, res) => {
  const keyword = await Keyword.findById(req.params.id);
  if (!keyword) {
    res.status(404);
    throw new Error('Keyword not found');
  }

  const proj = await Project.findById(keyword.project);
  if (!proj || proj.user.toString() !== req.user._id.toString()) {
    res.status(404);
    throw new Error('Keyword not found');
  }

  await keyword.deleteOne();
  res.json({ message: 'Keyword removed' });
});
