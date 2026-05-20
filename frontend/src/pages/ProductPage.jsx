import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import ComparisonTable from '../components/product/ComparisonTable.jsx';
import Loader from '../components/ui/Loader.jsx';
import apiClient from '../api/client.js';

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await apiClient.get(`/products/${id}`);
        setProduct(response.data.product);
      } catch (err) {
        setError(err.message || 'Unable to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="site-shell">
        <Navbar />
        <main className="page-content empty-state">
          <Loader size="100%" />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="site-shell">
        <Navbar />
        <main className="page-content empty-state">
          <h2>{error || 'Product not found'}</h2>
          <Link to="/search" className="button button-secondary">Back to search</Link>
        </main>
        <Footer />
      </div>
    );
  }

  const comparisonData = [
    { feature: 'Price', value: `₹${product.currentPrice}`, detail: product.originalPrice ? `₹${product.originalPrice}` : '—' },
    { feature: 'Discount', value: `${product.discount}%`, detail: product.coupon || 'No coupon' },
    { feature: 'Delivery', value: product.deliveryTime, detail: 'Fast delivery' },
    { feature: 'Rating', value: `${product.rating} ★`, detail: `${product.ratingCount} reviews` },
    { feature: 'Cashback', value: product.cashback || 'None', detail: `${product.sellerTrust}% trust` }
  ];

  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-content page-product">
        <section className="product-hero glass-card">
          <div className="image-preview" style={{ backgroundImage: `url(${product.image})` }} />
          <div className="product-details">
            <span className="eyebrow">{product.marketplace}</span>
            <h2>{product.title}</h2>
            <p>{product.description || 'Premium product details with discount, recommendations and delivery insights.'}</p>
            <div className="price-chip">
              <strong>₹{product.currentPrice}</strong>
              <span>{product.discount}% off</span>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href={product.affiliateLink || '/'} target="_blank" rel="noreferrer">Buy with offer</a>
              <Link className="button button-secondary" to="/compare">Compare now</Link>
            </div>
          </div>
        </section>

        <section className="comparison-section">
          <h3>Product comparison</h3>
          <ComparisonTable items={comparisonData} />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ProductPage;
