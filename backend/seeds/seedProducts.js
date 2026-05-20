import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import Product from '../models/Product.js';

dotenv.config();

const products = [
  {
    title: 'AI Active Noise Cancellation Earbuds',
    description: 'Premium earbuds with noise cancellation, fast charging and digital assistant integration.',
    category: 'Audio',
    marketplace: 'Amazon',
    image: 'https://images.unsplash.com/photo-1511974035430-5de47d3b95da?auto=format&fit=crop&w=900&q=80',
    currentPrice: 4999,
    originalPrice: 7999,
    discount: 38,
    rating: 4.8,
    ratingCount: 1850,
    deliveryTime: '2-3 days',
    cashback: '₹150 cashback',
    coupon: 'SOUND20',
    sellerTrust: 95,
    affiliateLink: 'https://www.amazon.in/dp/sample?tag=affiliate123',
    features: ['ANC', 'Wireless', '20h battery', 'Fast charge'],
    priceHistory: [
      { date: new Date('2026-01-12'), price: 6499 },
      { date: new Date('2026-02-05'), price: 5799 },
      { date: new Date('2026-03-18'), price: 4999 }
    ],
    popularity: 92,
    aiRecommendation: 'Great buy if you need ANC earbuds for work and travel.',
    aiScore: 87
  },
  {
    title: 'Designer Quilted Leather Jacket',
    description: 'Seasonal leather jacket with insulated lining and premium hardware for a fashion-forward fit.',
    category: 'Fashion',
    marketplace: 'Myntra',
    image: 'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=900&q=80',
    currentPrice: 7999,
    originalPrice: 12999,
    discount: 38,
    rating: 4.6,
    ratingCount: 820,
    deliveryTime: '3-5 days',
    cashback: '10% cashback',
    coupon: 'FASHION15',
    sellerTrust: 92,
    affiliateLink: 'https://www.myntra.com/product/sample?affid=partner123',
    features: ['Premium leather', 'Quilted finish', 'Water-resistant', 'Tailored fit'],
    priceHistory: [
      { date: new Date('2026-01-11'), price: 10999 },
      { date: new Date('2026-02-03'), price: 9999 },
      { date: new Date('2026-04-01'), price: 7999 }
    ],
    popularity: 84,
    aiRecommendation: 'Perfect for cold-weather style with long-term wear value.',
    aiScore: 81
  },
  {
    title: 'Advanced Skincare Glow Kit',
    description: 'Complete skincare set with serum, toner, moisturizer and SPF for daily glow and hydration.',
    category: 'Beauty',
    marketplace: 'Nykaa',
    image: 'https://images.unsplash.com/photo-1513708925966-3adf69276d5f?auto=format&fit=crop&w=900&q=80',
    currentPrice: 2799,
    originalPrice: 3999,
    discount: 30,
    rating: 4.7,
    ratingCount: 560,
    deliveryTime: '2-4 days',
    cashback: '₹80 cashback',
    coupon: 'GLOW25',
    sellerTrust: 89,
    affiliateLink: 'https://www.nykaa.com/product/sample?aff_id=affiliate123',
    features: ['Vitamin C', 'Broad spectrum SPF', 'Hydrating formula'],
    priceHistory: [
      { date: new Date('2026-02-10'), price: 3499 },
      { date: new Date('2026-03-20'), price: 2999 },
      { date: new Date('2026-04-30'), price: 2799 }
    ],
    popularity: 78,
    aiRecommendation: 'Best-seller set for glowing skin and daily protection.',
    aiScore: 86
  }
];

const seed = async () => {
  try {
    await connectDB();
    const existing = await Product.countDocuments();
    if (existing > 0) {
      console.log('Seed aborted. Products already exist:', existing);
      process.exit(0);
    }
    await Product.insertMany(products);
    console.log('Seed complete. Inserted products:', products.length);
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seed();
