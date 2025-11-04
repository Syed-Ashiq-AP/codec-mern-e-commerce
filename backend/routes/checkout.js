import express from 'express';
import {
  createCheckoutSession,
  createOrder,
  getOrders,
  getOrder,
  stripeWebhook
} from '../controllers/checkoutController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/webhook', express.raw({ type: 'application/json' }), stripeWebhook);

router.post('/session', protect, createCheckoutSession);
router.post('/order', protect, createOrder);
router.get('/orders', protect, getOrders);
router.get('/orders/:id', protect, getOrder);

export default router;
