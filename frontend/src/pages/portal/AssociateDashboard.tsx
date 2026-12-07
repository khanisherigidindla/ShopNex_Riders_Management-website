import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockStore } from '../../lib/mockStore';
import { useTranslation } from '../../i18n/LanguageContext';
import { StatusPill } from '../../components/site/StatusPill';
import { maskName, maskPhone } from '../../lib/utils';
import {
  Users,
  Copy,
  Check,
  Share2,
  LogOut,
  QrCode,
  Download,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';

export const AssociateDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { lang, setLang, t } = useTranslation();

  const portalUser = mockStore.getPortalUser();
  const [associate, setAssociate] = useState<any | null>(null);
  const [referrals, setReferrals] = useState<any[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!portalUser || portalUser.type !== 'associate') {
      navigate('/login');
      return;
    }
    const allAssocs = mockStore.getAssociates();
    const found = allAssocs.find((a) => a.id === portalUser.id || a.phone === portalUser.phone);
    if (found) {
      setAssociate(found);
      // Fetch referred candidates
      const allRidersRes = mockStore.getRiders();
      const referred = allRidersRes.riders.filter((r) => r.application?.referral_associate_id === found.id);
      setReferrals(referred);
    }
  }, [portalUser, navigate]);

  const handleLogout = () => {
    mockStore.logoutPortal();
    navigate('/');
  };

  const referralUrl = associate ? `${window.location.origin}/jobs?ref=${associate.code}` : '';

  const handleCopy = () => {
    navigator.clipboard.writeText(referralUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!associate) {
    return (
      <div className="py-20 text-center">
        <div className="w-10 h-10 border-4 border-brand border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <p className="text-xs text-ink-muted">Loading your associate dashboard...</p>
      </div>
    );
  }

  const activatedCount = referrals.filter((r) => r.application?.status === 'Activated').length;
  const inProgressCount = referrals.filter((r) => r.application?.status !== 'Activated' && !r.application?.status?.includes('Closed')).length;

  return (
    <div className="w-full py-10 md:py-14 bg-canvas min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Welcome Header */}
        <div className="rounded-card bg-gradient-to-r from-accent via-accent-hover to-brand text-white p-6 sm:p-8 shadow-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-xs uppercase font-bold tracking-widest text-white/80">
              Associate Portal · {associate.role === 'coordinator' ? 'Area Coordinator' : 'Recruitment Associate'}
            </span>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
              Hello, {associate.name}!
            </h1>
            <p className="text-xs sm:text-sm text-white/80">
              Associate Code: <b className="font-mono text-white text-base">{associate.code}</b> · Status: {associate.status}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
              className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold backdrop-blur-md transition-colors"
            >
              {lang === 'en' ? 'తెలుగు' : 'English'}
            </button>

            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-full bg-white text-ink hover:bg-white/90 text-xs font-bold flex items-center gap-1.5 shadow-soft transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-card bg-surface shadow-card border border-black/8 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-brand-soft text-brand flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-xs text-ink-muted uppercase font-bold tracking-wider block">
              Total Candidates Referred
            </span>
            <span className="font-heading font-extrabold text-3xl text-ink">
              {referrals.length}
            </span>
          </div>

          <div className="p-6 rounded-card bg-surface shadow-card border border-black/8 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <span className="text-xs text-ink-muted uppercase font-bold tracking-wider block">
              Activated Riders
            </span>
            <span className="font-heading font-extrabold text-3xl text-emerald-600">
              {activatedCount}
            </span>
          </div>

          <div className="p-6 rounded-card bg-surface shadow-card border border-black/8 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-xs text-ink-muted uppercase font-bold tracking-wider block">
              In Verification / Review
            </span>
            <span className="font-heading font-extrabold text-3xl text-amber-600">
              {inProgressCount}
            </span>
          </div>
        </div>

        {/* Share & QR Code Card */}
        <div className="rounded-card bg-surface p-6 sm:p-8 shadow-card border border-black/8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <span className="text-xs uppercase font-bold tracking-wider text-accent block">
              Share & Invite Riders
            </span>
            <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-ink">
              Your Unique Referral Link
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Share this link or QR code with job seekers in your community. When they apply, their applications will be automatically linked to your Associate ID.
            </p>

            <div className="flex items-center gap-2 max-w-lg">
              <input
                type="text"
                value={referralUrl}
                readOnly
                className="w-full text-xs font-mono p-3 rounded-xl border border-black/15 bg-black/5 text-ink"
              />
              <button
                onClick={handleCopy}
                className="px-5 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-bold shrink-0 flex items-center gap-1.5 shadow-soft transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Looking for delivery jobs in Hyderabad? Apply free through ShopNex using my coordinator link: ${referralUrl}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-pill bg-whatsapp text-white text-xs font-bold shadow-soft hover:bg-emerald-600 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>Share via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* QR Code Presentation Box */}
          <div className="md:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-canvas border border-black/8 text-center space-y-3">
            <div className="w-36 h-36 bg-white p-3 rounded-2xl shadow-soft border border-black/10 flex items-center justify-center">
              {/* Printable QR Code Graphic */}
              <div className="w-full h-full border-2 border-brand/30 rounded-xl flex flex-col items-center justify-center p-2 text-center">
                <QrCode className="w-16 h-16 text-brand mb-1" />
                <span className="text-[10px] font-mono font-bold text-ink">{associate.code}</span>
              </div>
            </div>
            <span className="text-[11px] text-ink-muted">Scan to Apply Online</span>
          </div>
        </div>

        {/* Masked Referrals List */}
        <div className="rounded-card bg-surface p-6 sm:p-8 shadow-card border border-black/8 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-black/8">
            <div>
              <h3 className="font-heading font-extrabold text-xl text-ink">
                Referred Candidates
              </h3>
              <p className="text-xs text-ink-muted">
                For privacy compliance, candidate details are securely masked.
              </p>
            </div>
            <span className="text-xs font-bold text-brand bg-brand-soft px-3 py-1 rounded-full">
              {referrals.length} Total
            </span>
          </div>

          {referrals.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <Users className="w-10 h-10 text-ink-muted mx-auto opacity-40" />
              <p className="text-sm font-semibold text-ink">No candidates referred yet</p>
              <p className="text-xs text-ink-muted max-w-sm mx-auto">
                Share your referral link on WhatsApp to help job seekers discover open delivery areas!
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-black/8 text-ink-muted uppercase tracking-wider text-[10px]">
                    <th className="pb-3 font-bold">Candidate</th>
                    <th className="pb-3 font-bold">Mobile</th>
                    <th className="pb-3 font-bold">Preferred Area</th>
                    <th className="pb-3 font-bold">Vehicle</th>
                    <th className="pb-3 font-bold">Current Status</th>
                    <th className="pb-3 font-bold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5">
                  {referrals.map((r) => (
                    <tr key={r.id} className="hover:bg-canvas/60">
                      <td className="py-3 font-bold text-ink">{maskName(r.name)}</td>
                      <td className="py-3 font-mono text-ink-muted">{maskPhone(r.phone)}</td>
                      <td className="py-3 text-ink">{r.application?.preferred_area || 'Hyderabad'}</td>
                      <td className="py-3 capitalize text-ink-muted">{r.vehicle}</td>
                      <td className="py-3">
                        <StatusPill status={r.application?.status || 'New'} size="sm" />
                      </td>
                      <td className="py-3 text-ink-muted">
                        {new Date(r.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
