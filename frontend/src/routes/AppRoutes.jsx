import { Routes, Route } from 'react-router-dom';
import LandingPage from '../pages/LandingPage.jsx';
import SearchPage from '../pages/SearchPage.jsx';
import ProductPage from '../pages/ProductPage.jsx';
import ComparisonPage from '../pages/ComparisonPage.jsx';
import AuthPage from '../pages/AuthPage.jsx';
import DashboardPage from '../pages/DashboardPage.jsx';
import WishlistPage from '../pages/WishlistPage.jsx';
import AdminPage from '../pages/AdminPage.jsx';
import ProfilePage from '../pages/ProfilePage.jsx';
import PageTransition from '../components/ui/PageTransition.jsx';

const AppRoutes = () => {
  return (
    <PageTransition>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/compare" element={<ComparisonPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </PageTransition>
  );
};

export default AppRoutes;
