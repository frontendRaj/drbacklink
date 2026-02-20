import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { PublisherPage } from './pages/PublisherPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ListYourSitePage } from './pages/ListYourSitePage';
import { GuestPostsPage } from './pages/GuestPostsPage';
import { AbcPlusPage } from './pages/AbcPlusPage';
import { AbcPlatinumPage } from './pages/AbcPlatinumPage';
import { DashboardPage } from './pages/DashboardPage';

function App() {
  return (
    <div className="min-h-screen bg-surface text-slate-800">
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<Navigate to="/abc-plus" replace />} />
          <Route path="/marketplace" element={<Navigate to="/" replace />} />
          <Route path="/publishers/:id" element={<PublisherPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/list-your-site" element={<ListYourSitePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/guest-posts" element={<GuestPostsPage />} />
          <Route path="/abc-plus" element={<AbcPlusPage />} />
          <Route path="/abc-platinum" element={<AbcPlatinumPage />} />
          <Route path="/dashboard/blog-links" element={<Navigate to="/dashboard/blog-posting" replace />} />
          <Route path="/dashboard/blog-posting" element={<DashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </div>
  );
}

export default App;
