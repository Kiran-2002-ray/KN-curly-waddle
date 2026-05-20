import express from 'express';
import { getProducts, getProductById, createAlert, getTrending, compareProducts } from '../controllers/productController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/trending', getTrending);
router.get('/compare', compareProducts);
router.get('/:id', getProductById);
router.post('/:id/alerts', protect, createAlert);

export default router;
