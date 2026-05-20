import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';

const WishlistPage = () => {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-content page-wishlist">
        <section className="hero-panel">
          <h2>Your wishlist</h2>
          <p>Save the best deals, track price drops and compare favorites side by side.</p>
        </section>
        <section className="wishlist-grid">
          <GlassCard title="Saved items" subtitle="Manage favorites" />
          <GlassCard title="Watch list" subtitle="Price alerts" />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default WishlistPage;
