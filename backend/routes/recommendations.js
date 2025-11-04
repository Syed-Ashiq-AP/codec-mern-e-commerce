import express from 'express';
import {
  getProductRecommendations,
  getUserPersonalizedRecommendations,
  getTrendingProducts
} from '../controllers/recommendationController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/product/:productId', getProductRecommendations);
router.get('/trending', getTrendingProducts);

router.get('/user', protect, getUserPersonalizedRecommendations);

export default router;
