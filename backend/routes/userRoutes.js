import express from 'express';
import { protect } from '../middleware/auth.js';
import { getProfile, updateProfile, getWishlist } from '../controllers/userController.js';

const router = express.Router();

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/wishlist', protect, getWishlist);

export default router;
