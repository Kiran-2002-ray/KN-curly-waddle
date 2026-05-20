import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';

const AuthPage = () => {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) await login({ email: form.email, password: form.password });
      else await register(form);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-content page-auth">
        <section className="auth-card glass-card">
          <h2>{isLogin ? 'Welcome back' : 'Create your account'}</h2>
          <form onSubmit={handleSubmit} className="auth-form">
            {!isLogin && (
              <label>
                Name
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </label>
            )}
            <label>
              Email
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </label>
            <label>
              Password
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            </label>
            <button className="button button-primary" type="submit">{isLogin ? 'Log in' : 'Sign up'}</button>
            <button type="button" className="button button-secondary" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Create account' : 'Already have an account?'}
            </button>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AuthPage;
