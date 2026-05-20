import Product from '../models/Product.js';
import User from '../models/User.js';

const buildFilters = (query) => {
  const { q, category, marketplace, minPrice, maxPrice } = query;
  const filters = {};
  if (q) {
    filters.$or = [
      { title: new RegExp(q, 'i') },
      { description: new RegExp(q, 'i') },
      { marketplace: new RegExp(q, 'i') }
    ];
  }
  if (category) filters.category = category;
  if (marketplace) filters.marketplace = marketplace;
  if (minPrice) filters.currentPrice = { ...filters.currentPrice, $gte: Number(minPrice) };
  if (maxPrice) filters.currentPrice = { ...filters.currentPrice, $lte: Number(maxPrice) };
  return filters;
};

const buildSort = (sortKey) => {
  switch (sortKey) {
    case 'price_asc':
      return { currentPrice: 1 };
    case 'price_desc':
      return { currentPrice: -1 };
    case 'rating':
      return { rating: -1 };
    case 'discount':
      return { discount: -1 };
    default:
      return { popularity: -1, createdAt: -1 };
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const filters = buildFilters(req.query);
    const sort = buildSort(req.query.sort);
    const limit = Math.min(Number(req.query.limit || 40), 100);

    const products = await Product.find(filters).sort(sort).limit(limit);
    res.json({ products });
  } catch (error) {
    next(error);
  }
};

export const compareProducts = async (req, res, next) => {
  try {
    const ids = req.query.ids ? req.query.ids.split(',') : [];
    const products = await Product.find({ _id: { $in: ids } }).limit(10);
    res.json({ products });
  } catch (error) {
    next(error);
  }
};

export const getTrending = async (req, res, next) => {
  try {
    const trending = await Product.find().sort({ popularity: -1 }).limit(12);
    res.json({ trending });
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json({ product });
  } catch (error) {
    next(error);
  }
};

export const createAlert = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });

    user.alerts.push({ product: product._id, targetPrice: req.body.targetPrice });
    await user.save();
    res.status(201).json({ message: 'Price alert created.' });
  } catch (error) {
    next(error);
  }
};
