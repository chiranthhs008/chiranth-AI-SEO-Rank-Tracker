import asyncHandler from 'express-async-handler';
import Competitor from '../models/Competitor.js';
import Project from '../models/Project.js';

export const addCompetitor = asyncHandler(async (req, res) => {
  const { project, domain } = req.body;

  const proj = await Project.findById(project);
  if (!proj || proj.user.toString() !== req.user._id.toString()) {
    res.status(404);
    throw new Error('Project not found');
  }

  const competitor = await Competitor.create({ project, domain: domain.trim() });
  res.status(201).json(competitor);
});

export const getCompetitors = asyncHandler(async (req, res) => {
  const { project } = req.query;
  const filter = project ? { project } : {};
  const competitors = await Competitor.find(filter).sort({ createdAt: -1 });
  res.json(competitors);
});

export const deleteCompetitor = asyncHandler(async (req, res) => {
  const competitor = await Competitor.findById(req.params.id);
  if (!competitor) {
    res.status(404);
    throw new Error('Competitor not found');
  }
  const proj = await Project.findById(competitor.project);
  if (!proj || proj.user.toString() !== req.user._id.toString()) {
    res.status(404);
    throw new Error('Competitor not found');
  }
  await competitor.deleteOne();
  res.json({ message: 'Competitor removed' });
});
