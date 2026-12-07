import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useTranslation } from '../../i18n/LanguageContext';
import { api } from '../../lib/api';
import { AssociateRole } from '../../lib/types';
import { Users, CheckCircle2, ShieldAlert, Copy, Check, ArrowRight, Share2 } from 'lucide-react';

export const Associate: React.FC = () => {
  const { t } = useTranslation();

  const [role, setRole] = useState<AssociateRole>('recruitment');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [background, setBackground] = useState('');
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [associateCode, setAssociateCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setErrorMsg('Please confirm your consent to join as an associate.');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10 || !/^[6-9]/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid 10-digit mobile number starting with 6-9');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await api.submitAssociate({
        role,
        name: fullName.trim(),
        phone: cleanPhone,
        email: email.trim(),
        city,
        background: background.trim(),
      });

      setAssociateCode(res.code);

      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#5B3DF5', '#FF8A00', '#16A34A'],
        });
      } catch (e) {
        // ignore
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to submit associate application.');
    } finally {
      setSubmitting(false);
    }
  };

  const referralUrl = associateCode ? `${window.location.origin}/jobs?ref=${associateCode}` : '';

  const handleCopy = () => {
    navigator.clipboard.writeText(referralUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand bg-brand-soft px-3 py-1 rounded-full">
            <Users className="w-3.5 h-3.5" />
            <span>Community Recruitment</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
            {t.assocTitle}
          </h1>
          <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
            {t.assocSub}
          </p>
        </div>

        {/* 2 Role Choice Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div
            onClick={() => setRole('coordinator')}
            className={`cursor-pointer rounded-card p-6 border-2 transition-all duration-200 ${
              role === 'coordinator'
                ? 'border-brand bg-brand-soft/30 shadow-card ring-2 ring-brand/20'
                : 'border-black/10 bg-surface hover:border-black/25'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="w-10 h-10 rounded-2xl bg-brand text-white flex items-center justify-center font-bold">
                1
              </span>
              {role === 'coordinator' && (
                <span className="text-xs font-bold text-brand bg-brand-soft px-2.5 py-1 rounded-full">
                  Selected
                </span>
              )}
            </div>
            <h3 className="font-heading font-bold text-xl text-ink mb-2">
              {t.assocCard1Title}
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              {t.assocCard1Desc}
            </p>
          </div>

          <div
            onClick={() => setRole('recruitment')}
            className={`cursor-pointer rounded-card p-6 border-2 transition-all duration-200 ${
              role === 'recruitment'
                ? 'border-accent bg-accent/10 shadow-card ring-2 ring-accent/20'
                : 'border-black/10 bg-surface hover:border-black/25'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="w-10 h-10 rounded-2xl bg-accent text-white flex items-center justify-center font-bold">
                2
              </span>
              {role === 'recruitment' && (
                <span className="text-xs font-bold text-accent bg-accent-soft px-2.5 py-1 rounded-full">
                  Selected
                </span>
              )}
            </div>
            <h3 className="font-heading font-bold text-xl text-ink mb-2">
              {t.assocCard2Title}
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              {t.assocCard2Desc}
            </p>
          </div>
        </div>

        {/* Success Screen */}
        {associateCode ? (
          <div className="rounded-card bg-surface p-8 sm:p-12 shadow-card border border-brand/20 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-soft">
              <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
                {t.assocSuccessTitle}
              </h2>
              <p className="text-sm text-ink-muted max-w-md mx-auto">
                Your associate profile is active. Use your unique code and referral link below to invite job seekers.
              </p>
            </div>

            {/* Associate ID & Link Box */}
            <div className="p-6 rounded-2xl bg-brand-soft/70 border border-brand/20 max-w-md mx-auto space-y-4 text-left">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-brand block mb-1">
                  {t.assocIdLabel}
                </span>
                <span className="font-heading font-extrabold text-2xl text-ink tracking-tight">
                  {associateCode}
                </span>
              </div>

              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-brand block mb-1">
                  {t.assocRefUrlLabel}
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={referralUrl}
                    readOnly
                    className="w-full text-xs font-mono p-2.5 rounded-lg border border-black/15 bg-white text-ink"
                  />
                  <button
                    onClick={handleCopy}
                    className="px-4 py-2.5 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold shrink-0 flex items-center gap-1.5 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? t.copiedBtn : t.copyBtn}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-center gap-4">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Looking for a delivery job in Hyderabad? Apply free with ShopNex using my coordinator link: ${referralUrl}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-pill bg-whatsapp hover:bg-emerald-600 text-white font-bold text-sm shadow-soft flex items-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                <span>Share via WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          /* Application Form */
          <div className="rounded-card bg-surface shadow-card border border-black/8 p-6 sm:p-10 space-y-6">
            <h3 className="font-heading font-extrabold text-xl text-ink">
              {t.assocFormTitle}
            </h3>

            {errorMsg && (
              <div className="p-4 rounded-xl bg-danger/10 border border-danger/20 text-danger text-sm font-medium">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                  {t.fullName} *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    {t.mobileNumber} *
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-ink-muted">
                      +91
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit number"
                      maxLength={10}
                      className="w-full pl-14 pr-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                  {t.cityLabel}
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                  {t.backgroundLabel}
                </label>
                <textarea
                  value={background}
                  onChange={(e) => setBackground(e.target.value)}
                  placeholder="E.g. community organizer, business owner, former rider lead..."
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                />
              </div>

              {/* Disclaimer */}
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed flex items-start gap-2.5">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <span>{t.assocDisclaimer}</span>
              </div>

              {/* Guidelines Box */}
              <div className="p-4 rounded-xl bg-canvas border border-black/8 space-y-2 text-xs text-ink-muted">
                <h5 className="font-bold text-ink uppercase tracking-wider">{t.assocGuidelines}:</h5>
                <ul className="list-disc pl-4 space-y-1">
                  <li>{t.assocRule1}</li>
                  <li>{t.assocRule2}</li>
                  <li>{t.assocRule3}</li>
                </ul>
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
                    I agree to the Associate Guidelines and confirm I will coordinate honestly without charging job seekers.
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
                    <span>{t.submitAssociateBtn}</span>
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
