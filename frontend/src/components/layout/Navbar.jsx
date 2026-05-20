import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../../context/AppContext.jsx';
import { motion } from 'framer-motion';

const navItems = [
  { label: 'Search', href: '/search' },
  { label: 'Wishlist', href: '/wishlist' },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Admin', href: '/admin' }
];

const Navbar = () => {
  const { theme, setTheme } = useTheme();

  return (
    <motion.header className="topbar" initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="brand">
        <Link to="/">Curly Waddle</Link>
      </div>
      <nav>
        {navItems.map((item) => (
          <NavLink key={item.href} to={item.href} className={({ isActive }) => (isActive ? 'active' : '')}>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <button className="theme-switch" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        {theme === 'dark' ? 'Light' : 'Dark'}
      </button>
    </motion.header>
  );
};

export default Navbar;
