import express from 'express';
import { protect, adminOnly } from '../middleware/auth.js';
import { getAnalytics, getAdminProducts } from '../controllers/adminController.js';

const router = express.Router();

router.use(protect, adminOnly);
router.get('/analytics', getAnalytics);
router.get('/products', getAdminProducts);

export default router;
