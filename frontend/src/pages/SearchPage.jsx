import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import AnimatedCard from '../components/ui/AnimatedCard.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import Loader from '../components/ui/Loader.jsx';
import apiClient from '../api/client.js';

const SearchPage = () => {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const response = await apiClient.get('/products', {
          params: {
            q: query,
            limit: 40,
            sort: 'popularity'
          }
        });
        if (active) setProducts(response.data.products || []);
      } catch (err) {
        if (active) setError(err.message || 'Search failed');
      } finally {
        if (active) setLoading(false);
      }
    }, 250);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-content page-search">
        <section className="search-hero">
          <div className="hero-copy">
            <h2>Smart product search</h2>
            <p>Compare prices, coupons, delivery times and seller trust across marketplaces instantly.</p>
            <div className="search-bar">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for headphones, jackets, skincare..." />
            </div>
          </div>
        </section>

        <section className="results-grid">
          {loading ? (
            Array.from({ length: 6 }).map((_, index) => <Loader key={index} />)
          ) : error ? (
            <div className="empty-state">{error}</div>
          ) : products.length ? (
            products.map((product) => (
              <AnimatedCard key={product._id}>
                <ProductCard product={product} />
              </AnimatedCard>
            ))
          ) : (
            <div className="empty-state">No products found. Try a broader search.</div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SearchPage;
