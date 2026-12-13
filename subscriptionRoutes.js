import express from 'express';
import { createCheckout, portal, webhook } from '../controllers/subscriptionController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/checkout', protect, createCheckout);
router.post('/portal', protect, portal);
router.post('/webhook', express.raw({ type: 'application/json' }), webhook);

export default router;
