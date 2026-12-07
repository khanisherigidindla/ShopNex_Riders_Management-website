import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { api } from '../../lib/api';
import { Timeline } from '../../components/site/Timeline';
import { StatusPill } from '../../components/site/StatusPill';
import {
  Compass,
  Search,
  User,
  Users,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  MapPin,
  Calendar,
} from 'lucide-react';

export const Track: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();

  const [activeTab, setActiveTab] = useState<'app' | 'assoc'>('app');
  const [query, setQuery] = useState(searchParams.get('ref') || '');
  const [searching, setSearching] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const initialRef = searchParams.get('ref');
    if (initialRef) {
      setQuery(initialRef);
      handleSearch(initialRef);
    }
  }, [searchParams]);

  const handleSearch = async (val?: string) => {
    const q = (val || query).trim();
    if (!q) return;

    setSearching(true);
    setSearched(true);
    setResult(null);

    try {
      if (activeTab === 'app' || q.toUpperCase().startsWith('SN-')) {
        const res = await api.trackApplication(q);
        setResult(res);
      } else {
        const res = await api.trackAssociate(q);
        setResult(res);
      }
    } catch (e) {
      setResult({ found: false });
    } finally {
      setSearching(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch();
  };

  return (
    <div className="w-full py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand bg-brand-soft px-3 py-1 rounded-full">
            <Compass className="w-3.5 h-3.5" />
            <span>Real-time Status</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-ink">
            {t.trackTitle}
          </h1>
          <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
            {t.trackSub}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex p-1.5 rounded-full bg-surface border border-black/10 max-w-md mx-auto mb-6 shadow-2xs">
          <button
            onClick={() => {
              setActiveTab('app');
              setResult(null);
              setSearched(false);
            }}
            className={`flex-1 py-2 px-4 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'app'
                ? 'bg-brand text-white shadow-soft'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {t.tabApp}
          </button>
          <button
            onClick={() => {
              setActiveTab('assoc');
              setResult(null);
              setSearched(false);
            }}
            className={`flex-1 py-2 px-4 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'assoc'
                ? 'bg-brand text-white shadow-soft'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {t.tabAssoc}
          </button>
        </div>

        {/* Search Input Box */}
        <div className="rounded-card bg-surface p-6 sm:p-8 shadow-card border border-black/8 mb-8">
          <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={activeTab === 'app' ? t.enterSn : t.enterSna}
                className="w-full pl-12 pr-4 py-3.5 rounded-pill border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-bold uppercase tracking-wider text-ink"
                required
              />
            </div>
            {/* Vibrant and responsive check button (fixing the faded look!) */}
            <button
              type="submit"
              disabled={searching}
              className="px-8 py-3.5 rounded-pill bg-accent hover:bg-accent-hover text-white font-extrabold text-sm shadow-soft hover:shadow-floating transition-all active:scale-95 disabled:opacity-50 shrink-0"
            >
              {searching ? 'Checking...' : t.checkBtn}
            </button>
          </form>

          {/* Privacy Note */}
          <div className="mt-4 pt-4 border-t border-black/5 flex items-start gap-2 text-xs text-ink-muted">
            <ShieldCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
            <span>{t.noPersonalDataNote}</span>
          </div>
        </div>

        {/* Search Results */}
        {searched && (
          <div>
            {!result || !result.found ? (
              <div className="rounded-card bg-surface p-8 border border-black/8 text-center space-y-4 shadow-soft">
                <AlertCircle className="w-12 h-12 text-ink-muted mx-auto" />
                <h3 className="font-heading font-bold text-lg text-ink">
                  No Record Found
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted max-w-sm mx-auto">
                  We could not find an application with code "{query}". Please verify the code or try demo reference{' '}
                  <span className="font-mono font-bold text-brand">SN-482913</span>.
                </p>
              </div>
            ) : activeTab === 'app' ? (
              <div className="rounded-card bg-surface p-6 sm:p-8 border border-black/8 shadow-card space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/8">
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-ink-muted block mb-1">
                      Application Reference
                    </span>
                    <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink tracking-tight">
                      {result.reference}
                    </h2>
                  </div>

                  <div className="flex items-center gap-3">
                    <StatusPill status={result.status} size="lg" />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-ink-muted">
                  <span className="flex items-center gap-1.5 bg-canvas px-3 py-1.5 rounded-full border border-black/5">
                    <MapPin className="w-3.5 h-3.5 text-brand" />
                    <span>Area: {result.area}</span>
                  </span>
                  <span className="flex items-center gap-1.5 bg-canvas px-3 py-1.5 rounded-full border border-black/5">
                    <Calendar className="w-3.5 h-3.5 text-accent" />
                    <span>Applied: {new Date(result.created_at).toLocaleDateString()}</span>
                  </span>
                </div>

                {/* Animated Status Timeline */}
                <div className="pt-2">
                  <Timeline currentStatus={result.status} history={result.timeline} />
                </div>

                {/* Login CTA for Full Profile */}
                <div className="pt-6 border-t border-black/8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-brand-soft/40 p-4 rounded-2xl">
                  <div>
                    <h5 className="font-bold text-sm text-ink">Want to see personal messages or update details?</h5>
                    <p className="text-xs text-ink-muted">Log in to your rider portal with your registered phone number.</p>
                  </div>
                  <Link
                    to="/login"
                    className="px-5 py-2.5 rounded-pill bg-brand hover:bg-brand-hover text-white text-xs font-bold shrink-0 shadow-soft"
                  >
                    Login with OTP
                  </Link>
                </div>
              </div>
            ) : (
              /* Associate Tracking Result */
              <div className="rounded-card bg-surface p-6 sm:p-8 border border-black/8 shadow-card space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/8">
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-ink-muted block mb-1">
                      Associate Code
                    </span>
                    <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
                      {result.associate?.code}
                    </h2>
                  </div>
                  <StatusPill status={result.associate?.status || 'Active'} size="lg" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-canvas border border-black/5">
                    <span className="text-xs text-ink-muted block mb-1">Associate Role</span>
                    <span className="font-bold text-sm text-ink uppercase tracking-wider">
                      {result.associate?.role}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-brand-soft/60 border border-brand/20">
                    <span className="text-xs text-brand font-semibold block mb-1">Total Referrals</span>
                    <span className="font-heading font-extrabold text-2xl text-brand">
                      {result.referral_count} Candidates
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <Link
                    to="/login"
                    className="px-6 py-2.5 rounded-pill bg-brand text-white font-bold text-xs"
                  >
                    Open Full Associate Portal →
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
