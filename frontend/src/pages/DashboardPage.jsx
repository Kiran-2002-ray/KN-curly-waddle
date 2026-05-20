import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';

const DashboardPage = () => {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-content page-dashboard">
        <section className="dashboard-hero glass-card">
          <h2>Welcome to your smart dashboard</h2>
          <p>Track recent searches, alerts, trending products, and AI styling suggestions in one view.</p>
        </section>
        <section className="dashboard-grid">
          <GlassCard title="Recently viewed" subtitle="Quick access" />
          <GlassCard title="Price drop alerts" subtitle="Stay notified" />
          <GlassCard title="Top recommendations" subtitle="Personalized" />
          <GlassCard title="Coupon scanner" subtitle="Automatic savings" />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;
