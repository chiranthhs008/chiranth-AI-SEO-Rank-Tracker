import express from 'express';
import {
  suggestKeywords,
  clusterKeywords,
  contentRecommendations,
  weeklyInsights,
} from '../controllers/aiController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/suggest-keywords', protect, suggestKeywords);
router.post('/cluster', protect, clusterKeywords);
router.post('/content-recommendations', protect, contentRecommendations);
router.get('/weekly-insights', protect, weeklyInsights);

export default router;
