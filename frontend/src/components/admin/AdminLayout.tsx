import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { mockStore } from '../../lib/mockStore';
import {
  LayoutDashboard,
  Users,
  MapPin,
  UserCheck,
  Inbox,
  Send,
  Sparkles,
  FileEdit,
  Settings,
  Shield,
  History,
  Trash2,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ExternalLink,
  PlusCircle,
  Bell,
} from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const adminSession = mockStore.getAdminSession();

  const handleLogout = () => {
    mockStore.logoutAdmin();
    navigate('/sa/login');
  };

  const navItems = [
    { to: '/sa/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/sa/riders', label: 'Riders & Applications', icon: Users },
    { to: '/sa/areas', label: 'Areas / Locations', icon: MapPin },
    { to: '/sa/associates', label: 'Associates & Network', icon: UserCheck },
    { to: '/sa/inbox', label: 'Unified Inbox', icon: Inbox },
    { to: '/sa/messaging', label: 'Messaging & Broadcast', icon: Send },
    { to: '/sa/ads', label: 'Ads & Promotions', icon: Sparkles },
    { to: '/sa/content', label: 'Content CMS', icon: FileEdit },
    { to: '/sa/settings', label: 'Site Settings', icon: Settings },
    { to: '/sa/account', label: 'Account & Team', icon: Shield },
    { to: '/sa/audit', label: 'Audit Log', icon: History },
    { to: '/sa/trash', label: 'Trash & Privacy', icon: Trash2 },
  ];

  return (
    <div className="min-h-screen bg-canvas flex flex-col md:flex-row text-ink font-body">
      {/* Mobile Top Header */}
      <div className="md:hidden bg-surface border-b border-black/10 px-4 py-3 flex items-center justify-between sticky top-0 z-50 shadow-2xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1.5 rounded-lg text-ink hover:bg-black/5"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <span className="font-heading font-extrabold text-lg text-ink">
            Shop<span className="text-accent">Nex</span> <span className="text-xs bg-brand-soft text-brand px-1.5 py-0.5 rounded font-mono font-bold">Admin</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleLogout}
            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Sidebar (Desktop Collapsible) */}
      <aside
        className={`bg-surface border-r border-black/8 transition-all duration-300 flex flex-col justify-between z-40 shrink-0 ${
          collapsed ? 'w-20' : 'w-64'
        } hidden md:flex min-h-screen sticky top-0 h-screen`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Logo / Header */}
          <div className="p-5 border-b border-black/5 flex items-center justify-between">
            <Link to="/sa/dashboard" className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-accent flex items-center justify-center text-white font-heading font-extrabold text-lg shrink-0 shadow-soft">
                S
              </div>
              {!collapsed && (
                <div className="flex flex-col">
                  <span className="font-heading font-extrabold text-lg tracking-tight text-ink">
                    Shop<span className="text-accent">Nex</span>
                  </span>
                  <span className="text-[10px] tracking-wider uppercase font-bold text-brand -mt-1">
                    Super Admin
                  </span>
                </div>
              )}
            </Link>

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1 rounded-lg text-ink-muted hover:text-ink hover:bg-black/5 transition-colors hidden lg:block"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <ChevronRight className={`w-4 h-4 transition-transform ${collapsed ? '' : 'rotate-180'}`} />
            </button>
          </div>

          {/* Nav List */}
          <nav className="flex-1 overflow-y-auto p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  title={collapsed ? item.label : undefined}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? 'bg-brand text-white shadow-soft font-bold'
                      : 'text-ink-muted hover:text-ink hover:bg-brand-soft/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-brand'}`} />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Actions: View Live Site & Logout */}
          <div className="p-3 border-t border-black/5 space-y-1">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-ink-muted hover:text-ink hover:bg-black/5 transition-colors"
              title={collapsed ? 'View Public Site' : undefined}
            >
              <ExternalLink className="w-4 h-4 text-accent shrink-0" />
              {!collapsed && <span>View Public Site</span>}
            </a>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
              title={collapsed ? 'Logout' : undefined}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Sign Out</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer (When Open) */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex">
          <div className="bg-surface w-72 h-full flex flex-col justify-between p-4 shadow-floating animate-in slide-in-from-left duration-200">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-black/10">
                <span className="font-heading font-extrabold text-xl text-ink">
                  Shop<span className="text-accent">Nex</span> Admin
                </span>
                <button onClick={() => setMobileOpen(false)} className="p-1">
                  <X className="w-5 h-5 text-ink" />
                </button>
              </div>

              <nav className="space-y-1 mt-4">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = location.pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                        active ? 'bg-brand text-white' : 'text-ink-muted hover:text-ink hover:bg-black/5'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-black/10">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2 text-rose-600 font-bold text-sm"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Pane */}
      <main className="flex-1 overflow-x-hidden min-h-screen flex flex-col">
        {/* Admin Top Banner: Demo Mode Indicator & Super Admin details */}
        <div className="bg-white border-b border-black/8 px-6 py-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-0.5 rounded-full bg-accent/15 text-accent font-bold uppercase tracking-wider text-[10px]">
              Super Admin Mode
            </span>
            <span className="text-ink-muted hidden sm:inline">
              Signed in as: <b>{adminSession?.email || 'Admin'}</b>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/sa/riders"
              className="px-3 py-1 rounded-full bg-brand-soft text-brand font-bold text-xs hover:bg-brand hover:text-white transition-colors flex items-center gap-1"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>+ Add Rider</span>
            </Link>

            <Link
              to="/sa/messaging"
              className="px-3 py-1 rounded-full bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors flex items-center gap-1"
            >
              <Send className="w-3 h-3" />
              <span>Broadcast</span>
            </Link>
          </div>
        </div>

        <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
