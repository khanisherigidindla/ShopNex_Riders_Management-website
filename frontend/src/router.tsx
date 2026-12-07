import React from 'react';
import { createBrowserRouter, Outlet, Navigate } from 'react-router-dom';
import { Header } from './components/site/Header';
import { BottomNav } from './components/site/BottomNav';
import { Footer } from './components/site/Footer';
import { AdminLayout } from './components/admin/AdminLayout';
import { mockStore } from './lib/mockStore';

// Public Pages
import { Home } from './pages/public/Home';
import { Jobs } from './pages/public/Jobs';
import { AreaPage } from './pages/public/AreaPage';
import { Associate } from './pages/public/Associate';
import { Franchise } from './pages/public/Franchise';
import { Support } from './pages/public/Support';
import { Training } from './pages/public/Training';
import { About } from './pages/public/About';
import { Contact } from './pages/public/Contact';
import { Faq } from './pages/public/Faq';
import { Privacy } from './pages/public/Privacy';
import { Terms } from './pages/public/Terms';
import { Track } from './pages/public/Track';
import { Login } from './pages/public/Login';
import { NotFound } from './pages/public/NotFound';

// Portal Pages
import { RiderDashboard } from './pages/portal/RiderDashboard';
import { AssociateDashboard } from './pages/portal/AssociateDashboard';

// Super Admin Pages
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminSetup } from './pages/admin/AdminSetup';
import { Dashboard } from './pages/admin/Dashboard';
import { Riders } from './pages/admin/Riders';
import { Areas } from './pages/admin/Areas';
import { Associates } from './pages/admin/Associates';
import { Inbox } from './pages/admin/Inbox';
import { Messaging } from './pages/admin/Messaging';
import { Ads } from './pages/admin/Ads';
import { ContentCMS } from './pages/admin/ContentCMS';
import { Settings } from './pages/admin/Settings';
import { AccountSecurity } from './pages/admin/AccountSecurity';
import { AuditLog } from './pages/admin/AuditLog';
import { TrashPrivacy } from './pages/admin/TrashPrivacy';

// Layout wrapper for public pages
const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-canvas">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <BottomNav />
      <Footer />
    </div>
  );
};

// Guard for Super Admin routes
const AdminRouteGuard: React.FC = () => {
  const session = mockStore.getAdminSession();
  if (!session) {
    return <Navigate to="/sa/login" replace />;
  }
  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
};

export const router = createBrowserRouter([
  // Public Routes
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'jobs', element: <Jobs /> },
      { path: 'jobs/:id', element: <AreaPage /> },
      { path: 'associate', element: <Associate /> },
      { path: 'franchise', element: <Franchise /> },
      { path: 'support', element: <Support /> },
      { path: 'training', element: <Training /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'faq', element: <Faq /> },
      { path: 'privacy', element: <Privacy /> },
      { path: 'terms', element: <Terms /> },
      { path: 'track', element: <Track /> },
      { path: 'login', element: <Login /> },
      { path: 'rider/portal', element: <RiderDashboard /> },
      { path: 'associate/portal', element: <AssociateDashboard /> },
      { path: '*', element: <NotFound /> },
    ],
  },

  // Super Admin Auth & Setup
  { path: '/sa/login', element: <AdminLogin /> },
  { path: '/sa/setup', element: <AdminSetup /> },

  // Super Admin Protected Console
  {
    path: '/sa',
    element: <AdminRouteGuard />,
    children: [
      { index: true, element: <Navigate to="/sa/dashboard" replace /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'riders', element: <Riders /> },
      { path: 'areas', element: <Areas /> },
      { path: 'associates', element: <Associates /> },
      { path: 'inbox', element: <Inbox /> },
      { path: 'messaging', element: <Messaging /> },
      { path: 'ads', element: <Ads /> },
      { path: 'content', element: <ContentCMS /> },
      { path: 'settings', element: <Settings /> },
      { path: 'account', element: <AccountSecurity /> },
      { path: 'audit', element: <AuditLog /> },
      { path: 'trash', element: <TrashPrivacy /> },
    ],
  },
]);
