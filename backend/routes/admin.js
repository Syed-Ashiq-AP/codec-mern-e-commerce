import express from 'express';
import {
  getAllOrders,
  updateOrderStatus,
  getAllUsers,
  updateUserRole,
  bulkUploadProducts,
  getAnalytics,
  updateInventory
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.get('/orders', getAllOrders);
router.put('/orders/:id', updateOrderStatus);

router.get('/users', getAllUsers);
router.put('/users/:id', updateUserRole);

router.post('/products/bulk', bulkUploadProducts);
router.put('/inventory/:id', updateInventory);

router.get('/analytics', getAnalytics);

export default router;
