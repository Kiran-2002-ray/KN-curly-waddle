import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';

const ComparisonPage = () => {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-content page-compare">
        <section className="hero-panel">
          <div className="hero-copy">
            <h2>Real-time price comparison</h2>
            <p>Review product variants, coupons, delivery times, cashback offers and trust scores side by side.</p>
          </div>
        </section>

        <section className="comparison-highlights">
          <GlassCard title="AI wait or buy" subtitle="Recommended decision" />
          <GlassCard title="Price history" subtitle="Track savings over time" />
          <GlassCard title="Auto coupon finder" subtitle="Earn more with every purchase" />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ComparisonPage;
