import express from 'express';
import { body } from 'express-validator';
import {
  addCompetitor,
  getCompetitors,
  deleteCompetitor,
} from '../controllers/competitorController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(protect, getCompetitors)
  .post(protect, [body('domain').trim().notEmpty()], addCompetitor);

router.delete('/:id', protect, deleteCompetitor);

export default router;
