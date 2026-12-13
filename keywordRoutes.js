import express from 'express';
import { body, param } from 'express-validator';
import {
  addKeyword,
  bulkImportKeywords,
  getKeywords,
  deleteKeyword,
  updateKeyword,
} from '../controllers/keywordController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(protect, getKeywords)
  .post(protect, [
    body('project').trim().notEmpty(),
    body('keyword').trim().notEmpty(),
  ], addKeyword);

router.post('/import', protect, bulkImportKeywords);

router.route('/:id')
  .put(protect, [
    param('id').trim().notEmpty(),
    body('keyword').optional().trim().notEmpty(),
    body('cluster').optional().trim(),
    body('intent').optional().isIn(['informational', 'commercial', 'transactional']),
  ], updateKeyword)
  .delete(protect, deleteKeyword);

export default router;
