import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { mockStore } from '../../lib/mockStore';
import { useTranslation } from '../../i18n/LanguageContext';
import { Timeline } from '../../components/site/Timeline';
import { StatusPill } from '../../components/site/StatusPill';
import { getWhatsAppUrl, PHONE_NUMBER } from '../../lib/whatsapp';
import {
  User,
  LogOut,
  MessageSquare,
  Phone,
  HelpCircle,
  PlusCircle,
  MapPin,
  Bike,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';

export const RiderDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { lang, setLang, t } = useTranslation();

  const portalUser = mockStore.getPortalUser();
  const [riderData, setRiderData] = useState<any | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [tickets, setTickets] = useState<any[]>([]);
  const [newTicketMsg, setNewTicketMsg] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Onboarding assistance');
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  useEffect(() => {
    if (!portalUser || portalUser.type !== 'rider') {
      navigate('/login');
      return;
    }
    const details = mockStore.getRiderById(portalUser.id);
    if (details) {
      setRiderData(details);
      setTickets(details.tickets);
    }
    // Get messages for rider
    const allMsgs = mockStore.getMessages();
    setMessages(allMsgs.slice(0, 5));
  }, [portalUser, navigate]);

  const handleLogout = () => {
    mockStore.logoutPortal();
    navigate('/');
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketMsg.trim() || !riderData) return;

    mockStore.submitSupportTicket({
      category: ticketCategory,
      name: riderData.rider.name,
      phone: riderData.rider.phone,
      message: newTicketMsg.trim(),
      rider_id: riderData.rider.id,
    });

    setTicketSubmitted(true);
    setTimeout(() => {
      setTicketSubmitted(false);
      setShowTicketModal(false);
      setNewTicketMsg('');
      const updated = mockStore.getRiderById(riderData.rider.id);
      if (updated) setTickets(updated.tickets);
    }, 1500);
  };

  if (!riderData) {
    return (
      <div className="py-20 text-center">
        <div className="w-10 h-10 border-4 border-brand border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <p className="text-xs text-ink-muted">Loading your rider profile...</p>
      </div>
    );
  }

  const { rider, application } = riderData;
  const waCoordinatorUrl = getWhatsAppUrl({
    context: 'support',
    lang,
    ref: application?.reference,
    area: application?.preferred_area,
  });

  return (
    <div className="w-full py-10 md:py-14 bg-canvas min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Welcome Header */}
        <div className="rounded-card bg-gradient-to-r from-brand via-brand-hover to-accent text-white p-6 sm:p-8 shadow-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-xs uppercase font-bold tracking-widest text-white/80">
              Rider Portal
            </span>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
              Welcome back, {rider.name}!
            </h1>
            <p className="text-xs sm:text-sm text-white/80">
              Phone: +91 {rider.phone} · Preferred Area: <b>{application?.preferred_area || 'Uppal'}</b>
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
              className="px-4 py-2 rounded-full bg-white text-brand hover:bg-white/90 text-xs font-bold flex items-center gap-1.5 shadow-soft transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Application Status Card */}
        {application && (
          <div className="rounded-card bg-surface p-6 sm:p-8 shadow-card border border-black/8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-black/8">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-ink-muted block mb-1">
                  Application Reference
                </span>
                <span className="font-heading font-extrabold text-2xl sm:text-3xl text-brand">
                  {application.reference}
                </span>
              </div>
              <StatusPill status={application.status} size="lg" />
            </div>

            {/* Timeline */}
            <div>
              <h4 className="text-xs uppercase font-bold tracking-wider text-ink-muted mb-4">
                Recruitment Progress
              </h4>
              <Timeline currentStatus={application.status} history={application.history} />
            </div>

            {/* Coordinator Assistance Box */}
            <div className="p-4 rounded-2xl bg-brand-soft/60 border border-brand/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-brand uppercase tracking-wider">
                  Assigned Area Coordinator
                </span>
                <p className="text-sm font-semibold text-ink">Hyderabad Regional Fleet Support</p>
                <p className="text-xs text-ink-muted">Need help with document submission or platform app installation?</p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={waCoordinatorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-whatsapp text-white font-bold text-xs flex items-center gap-1.5 shadow-soft hover:bg-emerald-600 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Coordinator</span>
                </a>

                <a
                  href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
                  className="p-2 rounded-full bg-white text-brand border border-brand/20 hover:bg-brand-soft transition-colors"
                  title="Call ShopNex"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Two Columns: Messages from ShopNex & Support Tickets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Messages from ShopNex */}
          <div className="rounded-card bg-surface p-6 shadow-card border border-black/8 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-lg text-ink flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-brand" />
                <span>Messages from ShopNex</span>
              </h3>
              <span className="text-xs text-brand font-bold bg-brand-soft px-2 py-0.5 rounded-full">
                {messages.length} Updates
              </span>
            </div>

            {messages.length === 0 ? (
              <p className="text-xs text-ink-muted py-6 text-center">
                No broadcast messages sent to your area yet.
              </p>
            ) : (
              <div className="space-y-3">
                {messages.map((m) => (
                  <div key={m.id} className="p-3.5 rounded-xl bg-canvas border border-black/5 text-xs space-y-1">
                    <div className="flex items-center justify-between text-ink-muted">
                      <span className="font-bold text-brand uppercase text-[10px]">{m.channel}</span>
                      <span>{new Date(m.created_at).toLocaleDateString()}</span>
                    </div>
                    <p className="text-ink font-medium">
                      {lang === 'te' ? m.body_te : m.body_en}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Support Tickets */}
          <div className="rounded-card bg-surface p-6 shadow-card border border-black/8 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-lg text-ink flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-accent" />
                <span>My Support Tickets</span>
              </h3>
              <button
                onClick={() => setShowTicketModal(true)}
                className="px-3 py-1 rounded-full bg-accent text-white text-xs font-bold hover:bg-accent-hover transition-colors flex items-center gap-1"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>New Ticket</span>
              </button>
            </div>

            {tickets.length === 0 ? (
              <p className="text-xs text-ink-muted py-6 text-center">
                You haven't raised any support tickets.
              </p>
            ) : (
              <div className="space-y-3">
                {tickets.map((t) => (
                  <div key={t.id} className="p-3.5 rounded-xl bg-canvas border border-black/5 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-ink">{t.category}</span>
                      <StatusPill status={t.status} size="sm" />
                    </div>
                    <p className="text-ink-muted line-clamp-2">{t.message}</p>
                    {t.resolution_note && (
                      <p className="text-emerald-700 font-medium text-[11px] pt-1">
                        <b>Resolution:</b> {t.resolution_note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Apply for another area banner */}
        <div className="p-6 rounded-card bg-surface border border-black/8 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-heading font-bold text-base text-ink">Want to switch or add another delivery zone?</h4>
            <p className="text-xs text-ink-muted">You can apply for multiple open areas across Hyderabad.</p>
          </div>
          <Link
            to="/jobs"
            className="px-5 py-2.5 rounded-pill bg-brand hover:bg-brand-hover text-white font-bold text-xs shadow-soft shrink-0"
          >
            Browse Other Open Areas
          </Link>
        </div>
      </div>

      {/* Ticket Modal */}
      {showTicketModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-md w-full p-6 shadow-floating space-y-4">
            <h3 className="font-heading font-bold text-lg text-ink">Raise a Support Ticket</h3>
            {ticketSubmitted ? (
              <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold text-center flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Ticket submitted! Our coordinator will contact you.</span>
              </div>
            ) : (
              <form onSubmit={handleCreateTicket} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">Issue Category</label>
                  <select
                    value={ticketCategory}
                    onChange={(e) => setTicketCategory(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  >
                    <option value="Registration guidance">Registration guidance</option>
                    <option value="Application follow-up">Application follow-up</option>
                    <option value="Onboarding assistance">Onboarding assistance</option>
                    <option value="General questions">General questions</option>
                    <option value="Complaints">Complaints</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">Describe your query</label>
                  <textarea
                    value={newTicketMsg}
                    onChange={(e) => setNewTicketMsg(e.target.value)}
                    placeholder="Provide details so our team can help faster..."
                    rows={3}
                    className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                    required
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowTicketModal(false)}
                    className="px-4 py-2 rounded-full border border-black/10 text-xs font-bold text-ink-muted"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-accent text-white text-xs font-bold shadow-soft"
                  >
                    Submit Ticket
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
