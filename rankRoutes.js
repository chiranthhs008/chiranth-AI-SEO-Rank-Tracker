import express from 'express';
import {
  getRankHistory,
  getCurrentPositions,
  triggerManualCheck,
} from '../controllers/rankController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/history', protect, getRankHistory);
router.get('/current', protect, getCurrentPositions);
router.post('/check-now', protect, triggerManualCheck);

export default router;
