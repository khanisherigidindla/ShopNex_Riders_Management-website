import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import {
  Menu,
  X,
  ChevronDown,
  Globe,
  User,
  ShieldCheck,
  FileText,
  HelpCircle,
  Phone,
  Compass,
  Briefcase,
  Users,
  Building2,
  Info,
} from 'lucide-react';

export const Header: React.FC = () => {
  const { lang, toggleLang, t } = useTranslation();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/jobs', label: t.navJobs, icon: Briefcase },
    { to: '/associate', label: t.navAssociate, icon: Users },
    { to: '/franchise', label: t.navFranchise, icon: Building2 },
    { to: '/support', label: t.navSupport, icon: HelpCircle },
    { to: '/about', label: t.navAbout, icon: Info },
  ];

  const moreLinks = [
    { to: '/training', label: t.navTraining, icon: ShieldCheck },
    { to: '/contact', label: t.navContact, icon: Phone },
    { to: '/faq', label: t.navFaq, icon: HelpCircle },
    { to: '/track', label: t.navTrack, icon: Compass },
    { to: '/privacy', label: t.navPrivacy, icon: FileText },
    { to: '/terms', label: t.navTerms, icon: FileText },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-brand via-brand-hover to-accent text-white text-xs sm:text-sm font-medium py-2 px-4 text-center flex items-center justify-center gap-2 shadow-sm">
        <span className="inline-block w-2 h-2 rounded-full bg-accent animate-ping" />
        <span>{t.announcement}</span>
      </div>

      {/* Main Glass Header */}
      <div
        className={`w-full transition-all duration-200 border-b ${
          isScrolled
            ? 'glass-nav border-black/5 shadow-soft py-3'
            : 'bg-white/90 backdrop-blur-md border-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand to-accent flex items-center justify-center text-white font-heading font-extrabold text-xl shadow-soft group-hover:scale-105 transition-transform">
              S
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-2xl tracking-tight text-ink group-hover:text-brand transition-colors">
                Shop<span className="text-accent">Nex</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-ink-muted -mt-1">
                {t.brandTagline}
              </span>
            </div>
          </Link>

          {/* Desktop Nav (max 5 items + More dropdown) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all ${
                    active
                      ? 'bg-brand-soft text-brand font-semibold shadow-xs'
                      : 'text-ink-muted hover:text-ink hover:bg-black/5'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* More Dropdown */}
            <div className="relative">
              <button
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                onBlur={() => setTimeout(() => setMoreDropdownOpen(false), 200)}
                className="px-3.5 py-2 rounded-full text-sm font-medium text-ink-muted hover:text-ink hover:bg-black/5 flex items-center gap-1 transition-all"
              >
                <span>{t.navMore}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    moreDropdownOpen ? 'rotate-180 text-brand' : ''
                  }`}
                />
              </button>

              {moreDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-card border border-black/5 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  {moreLinks.map((sub) => {
                    const SubIcon = sub.icon;
                    return (
                      <Link
                        key={sub.to}
                        to={sub.to}
                        className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-ink-muted hover:text-brand hover:bg-brand-soft/60 transition-colors"
                      >
                        <SubIcon className="w-4 h-4 text-brand" />
                        <span>{sub.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Toggle Always Visible */}
            <button
              onClick={toggleLang}
              className="px-3 py-1.5 rounded-full border border-brand/20 bg-brand-soft/70 hover:bg-brand-soft text-brand font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-all shadow-xs hover:scale-105 active:scale-95"
              title="Change Language / భాషను మార్చండి"
            >
              <Globe className="w-3.5 h-3.5 text-brand" />
              <span>{lang === 'en' ? 'తెలుగు' : 'English'}</span>
            </button>

            {/* Login Link */}
            <Link
              to="/login"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium text-ink-muted hover:text-ink hover:bg-black/5 transition-all"
            >
              <User className="w-4 h-4" />
              <span>{t.navLogin}</span>
            </Link>

            {/* Apply Now CTA */}
            <Link
              to="/jobs"
              className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-pill bg-accent hover:bg-accent-hover text-white font-semibold text-xs sm:text-sm shadow-soft hover:shadow-floating transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-95 flex items-center gap-1.5"
            >
              <span>{t.navApplyNow}</span>
            </Link>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-ink hover:bg-black/5 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-xl border-b border-black/10 px-5 pt-3 pb-6 shadow-card animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-1.5">
            {[...navLinks, ...moreLinks].map((link) => {
              const Icon = link.icon;
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    active ? 'bg-brand text-white font-semibold' : 'text-ink hover:bg-black/5'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-brand'}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
            <div className="pt-3 border-t border-black/10 flex items-center justify-between">
              <Link
                to="/login"
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-brand"
              >
                <User className="w-4 h-4" />
                <span>{t.navLogin}</span>
              </Link>
              <button
                onClick={toggleLang}
                className="px-4 py-2 rounded-full bg-brand-soft text-brand font-semibold text-sm flex items-center gap-2"
              >
                <Globe className="w-4 h-4" />
                <span>{lang === 'en' ? 'తెలుగులోకి మార్చండి' : 'Switch to English'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
