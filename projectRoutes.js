import express from 'express';
import { body } from 'express-validator';
import {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .post(protect, [
    body('domain').trim().notEmpty(),
    body('targetCountry').optional().trim(),
    body('language').optional().trim(),
    body('device').optional().isIn(['desktop', 'mobile']),
  ], createProject)
  .get(protect, getProjects);

router.route('/:id')
  .get(protect, getProject)
  .put(protect, updateProject)
  .delete(protect, deleteProject);

export default router;
