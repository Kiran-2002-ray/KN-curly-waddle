import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  return (
    <motion.article whileHover={{ y: -8 }} className="product-card">
      <div className="product-image" style={{ backgroundImage: `url(${product.image})` }} />
      <div className="product-body">
        <span className="marketplace-chip">{product.marketplace}</span>
        <h3>{product.title}</h3>
        <p>{product.discount}% off · {product.deliveryTime}</p>
        <div className="price-row">
          <strong>₹{product.currentPrice}</strong>
          <span className="original">₹{product.originalPrice}</span>
        </div>
        <div className="score-row">
          <span>⭐ {product.rating}</span>
          <span>{product.sellerTrust}% trust</span>
        </div>
      </div>
      <Link className="button button-primary" to={`/product/${product._id}`}>Compare</Link>
    </motion.article>
  );
};

export default ProductCard;
