import express from 'express';
import {
  getAlerts,
  markRead,
  sendTestAlert,
} from '../controllers/alertController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getAlerts);
router.put('/:id/read', protect, markRead);
router.post('/test-email', protect, sendTestAlert);

export default router;
