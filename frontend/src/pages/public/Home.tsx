import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { api } from '../../lib/api';
import { LocationItem } from '../../lib/types';
import { AreaCard } from '../../components/site/AreaCard';
import { AdSlot } from '../../components/site/AdSlot';
import {
  Briefcase,
  Users,
  Building2,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Clock,
  Sparkles,
  Search,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';

export const Home: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [quickRef, setQuickRef] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getLocations().then((data) => {
      setLocations(data);
      setLoading(false);
    });
  }, []);

  const handleQuickTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickRef.trim()) return;
    navigate(`/track?ref=${encodeURIComponent(quickRef.trim())}`);
  };

  const actionCards = [
    {
      to: '/jobs',
      title: t.card1Title,
      desc: t.card1Desc,
      icon: Briefcase,
      color: 'from-brand to-brand-hover',
      border: 'hover:border-brand',
    },
    {
      to: '/associate',
      title: t.card2Title,
      desc: t.card2Desc,
      icon: Users,
      color: 'from-accent to-accent-hover',
      border: 'hover:border-accent',
    },
    {
      to: '/franchise',
      title: t.card3Title,
      desc: t.card3Desc,
      icon: Building2,
      color: 'from-indigo-600 to-violet-700',
      border: 'hover:border-indigo-500',
    },
    {
      to: '/support',
      title: t.card4Title,
      desc: t.card4Desc,
      icon: HelpCircle,
      color: 'from-emerald-600 to-teal-700',
      border: 'hover:border-emerald-500',
    },
  ];

  return (
    <div className="w-full">
      {/* Top Closable Ad Banner */}
      <AdSlot slot="top_banner" pagePath="/" />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-mesh-hero pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headline & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-soft/80 border border-brand/20 text-brand text-xs sm:text-sm font-semibold shadow-xs">
                <Sparkles className="w-4 h-4 text-accent" />
                <span>{t.heroBadge}</span>
              </div>

              {/* H1 Heading */}
              <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-ink leading-[1.15] tracking-tight">
                {t.heroTitle1}{' '}
                <span className="text-brand underline decoration-accent/40 decoration-wavy decoration-2">
                  {t.heroTitle2}
                </span>{' '}
                <span className="text-accent">{t.heroTitle3}</span>
              </h1>

              {/* Subheading */}
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
                {t.heroSub}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/jobs"
                  className="px-6 py-3.5 rounded-pill bg-brand hover:bg-brand-hover text-white font-bold text-sm sm:text-base shadow-card hover:shadow-floating transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 group"
                >
                  <span>{t.heroFindJobs}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/franchise"
                  className="px-6 py-3.5 rounded-pill bg-white hover:bg-black/5 text-ink border border-black/10 font-bold text-sm sm:text-base transition-colors"
                >
                  {t.heroFranchise}
                </Link>
              </div>

              {/* Trust Notes Badges */}
              <div className="pt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-ink-muted">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  <span>{t.trustBadge1}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand" />
                  <span>{t.trustBadge2}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-accent" />
                  <span>{t.trustBadge3}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Mini Tracker Card */}
            <div className="lg:col-span-5">
              <div className="rounded-card bg-surface p-6 sm:p-8 shadow-card border border-black/8 relative">
                <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2">
                  <span className="bg-accent text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-soft">
                    Live
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-soft text-brand flex items-center justify-center font-bold text-xl shadow-xs">
                    <Search className="w-6 h-6" />
                  </div>

                  <div>
                    <h3 className="font-heading font-extrabold text-xl text-ink">
                      {t.miniTrackerTitle}
                    </h3>
                    <p className="text-xs text-ink-muted mt-1">
                      {t.miniTrackerHint}
                    </p>
                  </div>

                  <form onSubmit={handleQuickTrack} className="space-y-3 pt-2">
                    <div className="relative">
                      <input
                        type="text"
                        value={quickRef}
                        onChange={(e) => setQuickRef(e.target.value)}
                        placeholder={t.miniTrackerPlaceholder}
                        className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium transition-all"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-pill bg-accent hover:bg-accent-hover text-white font-bold text-sm shadow-soft transition-all active:scale-98 flex items-center justify-center gap-2"
                    >
                      <span>{t.miniTrackerBtn}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </form>

                  <div className="pt-2 border-t border-black/5 text-[11px] text-ink-muted flex items-center justify-between">
                    <span>Demo reference: SN-482913</span>
                    <Link to="/track" className="text-brand font-semibold hover:underline">
                      More lookup options →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Action Cards Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
            What do you want to do today?
          </h2>
          <p className="text-ink-muted text-sm sm:text-base mt-2">
            Choose a path tailored for delivery candidates, local coordinators, and business partners.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {actionCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className={`rounded-card bg-surface p-6 border border-black/8 ${card.border} shadow-card hover:shadow-floating transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5`}
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.color} text-white flex items-center justify-center mb-5 shadow-soft group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-extrabold text-lg text-ink group-hover:text-brand transition-colors mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-6 flex items-center text-xs font-bold text-brand group-hover:text-accent transition-colors gap-1">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* In-feed Closable Promo Slot */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSlot slot="jobs_feed" pagePath="/" />
      </div>

      {/* How It Works (3 Steps) */}
      <section className="py-16 bg-white border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-ink">
              {t.hiwTitle}
            </h2>
            <p className="text-ink-muted text-sm sm:text-base mt-2">{t.hiwSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="rounded-card bg-canvas p-6 sm:p-8 border border-black/5 space-y-3">
              <span className="w-10 h-10 rounded-full bg-brand text-white font-heading font-extrabold text-lg flex items-center justify-center">
                1
              </span>
              <h3 className="font-heading font-bold text-lg text-ink">{t.hiwStep1Title}</h3>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                {t.hiwStep1Desc}
              </p>
            </div>

            <div className="rounded-card bg-canvas p-6 sm:p-8 border border-black/5 space-y-3">
              <span className="w-10 h-10 rounded-full bg-accent text-white font-heading font-extrabold text-lg flex items-center justify-center">
                2
              </span>
              <h3 className="font-heading font-bold text-lg text-ink">{t.hiwStep2Title}</h3>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                {t.hiwStep2Desc}
              </p>
            </div>

            <div className="rounded-card bg-canvas p-6 sm:p-8 border border-black/5 space-y-3">
              <span className="w-10 h-10 rounded-full bg-brand-hover text-white font-heading font-extrabold text-lg flex items-center justify-center">
                3
              </span>
              <h3 className="font-heading font-bold text-lg text-ink">{t.hiwStep3Title}</h3>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                {t.hiwStep3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recruitment Areas Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
              {t.areasTitle}
            </h2>
            <p className="text-ink-muted text-sm mt-1">{t.areasSub}</p>
          </div>

          <Link
            to="/jobs"
            className="text-sm font-bold text-brand hover:text-accent transition-colors flex items-center gap-1"
          >
            <span>View All Areas</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 rounded-card bg-white animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {locations.slice(0, 6).map((loc) => (
              <AreaCard key={loc.id} location={loc} />
            ))}
          </div>
        )}
      </section>

      {/* Why Riders Choose ShopNex */}
      <section className="py-16 bg-brand-soft/50 border-t border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-ink">
              {t.whyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-card bg-surface shadow-card border border-black/5 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-brand text-white flex items-center justify-center font-bold">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-ink">{t.why1Title}</h3>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">{t.why1Desc}</p>
            </div>

            <div className="p-6 rounded-card bg-surface shadow-card border border-black/5 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-accent text-white flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-ink">{t.why2Title}</h3>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">{t.why2Desc}</p>
            </div>

            <div className="p-6 rounded-card bg-surface shadow-card border border-black/5 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-success text-white flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-ink">{t.why3Title}</h3>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">{t.why3Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-brand to-brand-hover text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl tracking-tight">
            {t.ctaTitle}
          </h2>
          <p className="text-white/80 text-sm sm:text-base max-w-xl mx-auto">
            {t.ctaSub}
          </p>
          <div className="pt-2">
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-pill bg-accent hover:bg-accent-hover text-white font-extrabold text-base shadow-card hover:shadow-floating transition-all hover:scale-105 active:scale-95"
            >
              <span>{t.ctaBtn}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
