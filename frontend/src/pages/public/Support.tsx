import React, { useState } from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { api } from '../../lib/api';
import { PHONE_NUMBER, getWhatsAppUrl } from '../../lib/whatsapp';
import {
  HelpCircle,
  Phone,
  MessageSquare,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  FileCheck,
  Search,
  MessageCircle,
  Sparkles,
} from 'lucide-react';

export const Support: React.FC = () => {
  const { lang, t } = useTranslation();

  const [category, setCategory] = useState(t.suCat1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [ticketRef, setTicketRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const waUrl = getWhatsAppUrl({ context: 'support', lang });

  const categories = [
    { title: t.suCat1, desc: t.suCat1d, icon: FileCheck },
    { title: t.suCat2, desc: t.suCat2d, icon: Search },
    { title: t.suCat3, desc: t.suCat3d, icon: Sparkles },
    { title: t.suCat4, desc: t.suCat4d, icon: HelpCircle },
    { title: t.suCat5, desc: t.suCat5d, icon: AlertTriangle },
    { title: t.suCat6, desc: t.suCat6d, icon: MessageCircle },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setErrorMsg('Please confirm your consent to submit this support ticket.');
      return;
    }
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await api.submitSupportTicket({
        category,
        name: name.trim(),
        phone: phone.replace(/\D/g, '') || undefined,
        email: email.trim() || undefined,
        message: message.trim(),
      });
      setTicketRef(res.reference);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to submit ticket.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand bg-brand-soft px-3 py-1 rounded-full">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Dedicated Assistance</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
            {t.supportTitle}
          </h1>
          <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
            {t.supportSub}
          </p>

          {/* Direct WhatsApp & Call Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-pill bg-whatsapp hover:bg-emerald-600 text-white font-bold text-sm shadow-soft flex items-center gap-2 transition-transform hover:scale-105 active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.supportWhatsAppUs}</span>
            </a>

            <a
              href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
              className="px-6 py-3 rounded-pill bg-white hover:bg-black/5 text-ink font-bold text-sm border border-black/10 flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-brand" />
              <span>{t.supportCallUs}: {PHONE_NUMBER}</span>
            </a>
          </div>
        </div>

        {/* 6 Help Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            const selected = category === cat.title;
            return (
              <div
                key={i}
                onClick={() => setCategory(cat.title)}
                className={`cursor-pointer rounded-2xl p-5 border-2 transition-all ${
                  selected
                    ? 'border-brand bg-brand-soft/40 shadow-soft ring-2 ring-brand/20'
                    : 'border-black/8 bg-surface hover:border-black/20'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-brand-soft text-brand flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-base text-ink mb-1">
                  {cat.title}
                </h4>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {cat.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Support Ticket Submission Form */}
        {ticketRef ? (
          <div className="rounded-card bg-surface p-8 sm:p-12 shadow-card border border-brand/20 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-soft">
              <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
                Support Ticket Created!
              </h2>
              <p className="text-sm text-ink-muted max-w-md mx-auto">
                We have registered your support request. Our Hyderabad team will review it and respond via WhatsApp or call.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-brand-soft/70 border border-brand/20 max-w-xs mx-auto">
              <span className="text-xs uppercase font-bold tracking-wider text-brand block mb-1">
                Ticket Reference
              </span>
              <span className="font-heading font-extrabold text-2xl text-ink">
                {ticketRef}
              </span>
            </div>
          </div>
        ) : (
          <div className="rounded-card bg-surface shadow-card border border-black/8 p-6 sm:p-10 space-y-6">
            <h3 className="font-heading font-extrabold text-xl text-ink">
              {t.supportFormTitle}
            </h3>

            {errorMsg && (
              <div className="p-4 rounded-xl bg-danger/10 border border-danger/20 text-danger text-sm font-medium">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                  Selected Category
                </label>
                <input
                  type="text"
                  value={category}
                  readOnly
                  className="w-full px-4 py-3 rounded-xl border border-black/15 bg-black/5 text-ink text-sm font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    {t.fullName} *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    {t.mobileNumber}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                  Your Message or Question *
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.supportMsgPlaceholder}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                  required
                />
              </div>

              {/* Consent */}
              <div className="p-4 rounded-xl bg-canvas border border-black/8">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded text-brand focus:ring-brand"
                    required
                  />
                  <span className="text-xs text-ink-muted leading-relaxed">
                    I authorize ShopNex support team to contact me via Call, SMS or WhatsApp regarding this issue.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-pill bg-brand hover:bg-brand-hover text-white font-extrabold text-sm sm:text-base shadow-soft hover:shadow-floating transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <span>Submitting...</span>
                ) : (
                  <>
                    <span>{t.submitTicketBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
