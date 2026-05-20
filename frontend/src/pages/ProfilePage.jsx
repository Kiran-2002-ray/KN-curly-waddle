import { useState } from 'react';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const [name, setName] = useState(user?.name || '');

  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-content page-profile">
        <section className="profile-card glass-card">
          <h2>Profile settings</h2>
          <p>Update preferences, manage notifications, and keep your smart shopping profile in sync.</p>
          <label>
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <div className="profile-actions">
            <button className="button button-primary">Save settings</button>
            <button className="button button-secondary" onClick={logout}>Logout</button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ProfilePage;
