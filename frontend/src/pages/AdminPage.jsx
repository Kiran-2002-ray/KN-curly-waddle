import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';

const AdminPage = () => {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-content page-admin">
        <section className="hero-panel glass-card">
          <h2>Admin console</h2>
          <p>Monitor product analytics, manage catalogs, and review traffic from the AI marketplace engine.</p>
        </section>
        <section className="admin-grid">
          <GlassCard title="Analytics" subtitle="Users, conversions" />
          <GlassCard title="Products" subtitle="Inventory & trends" />
          <GlassCard title="Alerts" subtitle="Notifications" />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AdminPage;
