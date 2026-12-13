import express from 'express';
import { auditPage } from '../controllers/auditController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/on-page', protect, auditPage);

export default router;
