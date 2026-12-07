import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { Home, Briefcase, Compass, HelpCircle, User } from 'lucide-react';
import { mockStore } from '../../lib/mockStore';

export const BottomNav: React.FC = () => {
  const location = useLocation();
  const { t } = useTranslation();
  const portalUser = mockStore.getPortalUser();

  // If in admin view, don't show the public bottom nav
  if (location.pathname.startsWith('/sa') || location.pathname.startsWith('/admin')) {
    return null;
  }

  const items = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/jobs', label: 'Jobs', icon: Briefcase },
    { to: '/track', label: 'Track', icon: Compass },
    { to: '/support', label: 'Help', icon: HelpCircle },
    {
      to: portalUser ? (portalUser.type === 'associate' ? '/associate/portal' : '/rider/portal') : '/login',
      label: portalUser ? 'Portal' : 'Login',
      icon: User,
    },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-black/10 shadow-floating px-2 py-1.5 safe-area-bottom">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(item.to));

          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center min-w-[56px] py-1 px-2 rounded-xl transition-all duration-150 active:scale-95 ${
                active
                  ? 'text-brand font-bold'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <div
                className={`p-1 rounded-xl transition-all ${
                  active ? 'bg-brand-soft text-brand scale-110 shadow-xs' : ''
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[11px] mt-0.5 tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
