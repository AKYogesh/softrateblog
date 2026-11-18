import React from 'react';
import { Routes, Route, Navigate, Outlet, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Public Components & Pages
import Header from './components/public/Header';
import Footer from './components/public/Footer';
import HomePage from './pages/public/HomePage';
import BlogListingPage from './pages/public/BlogListingPage';
import CategoryPage from './pages/public/CategoryPage';
import ArticleDetailPage from './pages/public/ArticleDetailPage';
import SearchPage from './pages/public/SearchPage';
import AboutPage from './pages/public/AboutPage';
import InsightsPage from './pages/public/InsightsPage';

// Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminPostsListPage from './pages/admin/AdminPostsListPage';
import AdminPostEditorPage from './pages/admin/AdminPostEditorPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminAuthorsPage from './pages/admin/AdminAuthorsPage';
import AdminNewsDiscoveryPage from './pages/admin/AdminNewsDiscoveryPage';

// Public Layout Wrapper
function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Header />
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

// Protected Route for Admin CMS
function ProtectedAdminRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cms-surface-subtle">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  return <AdminLayout />;
}

export default function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/blogs" element={<BlogListingPage />} />
        <Route path="/category/:slug" element={<CategoryPage />} />
        <Route path="/article/:slug" element={<ArticleDetailPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/insights" element={<InsightsPage />} />
      </Route>

      {/* Admin Authentication */}
      <Route path="/admin/login" element={<AdminLoginPage />} />

      {/* Protected Admin CMS Studio */}
      <Route path="/admin" element={<ProtectedAdminRoute />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardPage />} />
        <Route path="posts" element={<AdminPostsListPage />} />
        <Route path="posts/new" element={<AdminPostEditorPage />} />
        <Route path="posts/:id/edit" element={<AdminPostEditorPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route path="authors" element={<AdminAuthorsPage />} />
        <Route path="news" element={<AdminNewsDiscoveryPage />} />
      </Route>

      {/* 404 Fallback */}
      <Route
        path="*"
        element={
          <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-surface">
            <h1 className="font-display-hero text-display-hero text-editorial-navy mb-2 font-bold">404</h1>
            <p className="font-headline-sm text-headline-sm text-on-surface-variant mb-6 font-semibold">Page Not Found</p>
            <Link to="/" className="px-5 py-2.5 bg-primary text-on-primary rounded-lg font-label-md text-label-md font-medium">
              Return to TechPulse Home
            </Link>
          </div>
        }
      />
    </Routes>
  );
}
