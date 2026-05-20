import mongoose from 'mongoose';

const priceHistorySchema = new mongoose.Schema({
  date: Date,
  price: Number
});

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: String,
  marketplace: String,
  image: String,
  currentPrice: Number,
  originalPrice: Number,
  discount: Number,
  rating: Number,
  ratingCount: Number,
  deliveryTime: String,
  cashback: String,
  coupon: String,
  sellerTrust: Number,
  affiliateLink: String,
  features: [String],
  priceHistory: [priceHistorySchema],
  popularity: { type: Number, default: 0 },
  aiRecommendation: String,
  aiScore: Number,
  createdAt: { type: Date, default: Date.now }
});

productSchema.index({ title: 'text', description: 'text', marketplace: 1, category: 1 });

const Product = mongoose.model('Product', productSchema);
export default Product;
