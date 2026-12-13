import asyncHandler from 'express-async-handler';
import Project from '../models/Project.js';
import Subscription from '../models/Subscription.js';

export const createProject = asyncHandler(async (req, res) => {
  const { domain, targetCountry, language, device } = req.body;
  const userId = req.user._id;

  const sub = await Subscription.findOne({ user: userId });
  const projectCount = await Project.countDocuments({ user: userId });

  if (sub && sub.plan === 'free' && projectCount >= 3) {
    res.status(403);
    throw new Error('Free plan limit reached. Upgrade to Pro.');
  }

  const project = await Project.create({
    user: userId,
    domain,
    targetCountry: targetCountry || 'US',
    language: language || 'en',
    device: device || 'desktop',
  });

  res.status(201).json(project);
});

export const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(projects);
});

export const getProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project || project.user.toString() !== req.user._id.toString()) {
    res.status(404);
    throw new Error('Project not found');
  }
  res.json(project);
});

export const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project || project.user.toString() !== req.user._id.toString()) {
    res.status(404);
    throw new Error('Project not found');
  }

  project.domain = req.body.domain || project.domain;
  project.targetCountry = req.body.targetCountry || project.targetCountry;
  project.language = req.body.language || project.language;
  project.device = req.body.device || project.device;
  project.isActive = req.body.isActive !== undefined ? req.body.isActive : project.isActive;

  const updated = await project.save();
  res.json(updated);
});

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project || project.user.toString() !== req.user._id.toString()) {
    res.status(404);
    throw new Error('Project not found');
  }
  await project.deleteOne();
  res.json({ message: 'Project removed' });
});
