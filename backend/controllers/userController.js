import User from '../models/User.js';

export const getProfile = async (req, res, next) => {
  try {
    const profile = await User.findById(req.user.id).select('-password');
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json({ profile });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const updates = { name: req.body.name, preferences: req.body.preferences };
    const profile = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).select('-password');
    res.json({ profile });
  } catch (error) {
    next(error);
  }
};

export const getWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).populate('wishlist');
    res.json({ wishlist: user.wishlist || [] });
  } catch (error) {
    next(error);
  }
};
