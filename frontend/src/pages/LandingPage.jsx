import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';
import { mockProducts } from '../data/mockProducts.js';

const LandingPage = () => {
  useEffect(() => {
    gsap.from('.hero-copy', { opacity: 0, y: 35, duration: 1, ease: 'power3.out', stagger: 0.12 });
  }, []);

  return (
    <div className="site-shell">
      <Navbar />
      <main className="landing-grid">
        <section className="hero-panel">
          <div className="hero-copy">
            <span className="eyebrow">AI shopping compare</span>
            <h1>Find the right price, right offer, right time to buy.</h1>
            <p>Smart search across Amazon, Flipkart, Myntra, Ajio, Meesho, Nykaa and more with premium product insights, alerts and recommendations.</p>
            <div className="hero-actions">
              <Link to="/search" className="button button-primary">Search products</Link>
              <Link to="/auth" className="button button-secondary">Join waitlist</Link>
            </div>
          </div>
        </section>

        <section className="feature-panel">
          <GlassCard title="AI price predictions" subtitle="Wait or buy" />
          <GlassCard title="Product analytics" subtitle="History graph & alerts" />
          <GlassCard title="Smart chatbot" subtitle="Ask for deals" />
        </section>

        <section className="trending-panel">
          <h2>Trending picks</h2>
          <div className="trending-grid">
            {mockProducts.map((product) => (
              <GlassCard key={product._id} title={product.title} subtitle={`₹${product.currentPrice} · ${product.marketplace}`}>
                <p>{product.discount}% off · {product.deliveryTime}</p>
              </GlassCard>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
