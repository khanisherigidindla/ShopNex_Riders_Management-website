import React, { useState } from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { api } from '../../lib/api';
import { EMAIL_ADDRESS } from '../../lib/whatsapp';
import { Building2, CheckCircle2, ShieldAlert, Mail, ArrowRight } from 'lucide-react';

export const Franchise: React.FC = () => {
  const { t } = useTranslation();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [preferredLocation, setPreferredLocation] = useState('');
  const [experience, setExperience] = useState('');
  const [investmentRange, setInvestmentRange] = useState('₹1–5 lakh');
  const [facility, setFacility] = useState('Rented office space ready');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [franchiseRef, setFranchiseRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setErrorMsg('Please confirm your consent to submit this enquiry.');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await api.submitFranchise({
        name: fullName.trim(),
        phone: cleanPhone,
        email: email.trim(),
        city,
        preferred_location: preferredLocation.trim(),
        experience: experience.trim(),
        investment_range: investmentRange,
        facility,
        message: message.trim(),
      });
      setFranchiseRef(res.reference);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to submit enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand bg-brand-soft px-3 py-1 rounded-full">
            <Building2 className="w-3.5 h-3.5" />
            <span>Business Partnership</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
            {t.franTitle}
          </h1>
          <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
            {t.franSub}
          </p>
        </div>

        {/* 4 Process Steps */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-12">
          {[
            { step: t.franStep1, desc: 'Submit business details online' },
            { step: t.franStep2, desc: 'Call with Hyderabad ops team' },
            { step: t.franStep3, desc: 'Zone feasibility evaluation' },
            { step: t.franStep4, desc: 'Agreement and center launch' },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-2xl bg-surface border border-black/8 text-center space-y-1">
              <span className="w-7 h-7 rounded-full bg-brand-soft text-brand font-bold text-xs flex items-center justify-center mx-auto mb-1">
                {i + 1}
              </span>
              <h4 className="font-heading font-bold text-xs sm:text-sm text-ink">{item.step}</h4>
              <p className="text-[11px] text-ink-muted">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Success Screen */}
        {franchiseRef ? (
          <div className="rounded-card bg-surface p-8 sm:p-12 shadow-card border border-brand/20 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-soft">
              <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
                Franchise Enquiry Received!
              </h2>
              <p className="text-sm text-ink-muted max-w-md mx-auto">
                Thank you for your interest in partnering with ShopNex. Our commercial team will review your location and contact you within 48 hours.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-brand-soft/70 border border-brand/20 max-w-xs mx-auto">
              <span className="text-xs uppercase font-bold tracking-wider text-brand block mb-1">
                Your Enquiry Reference
              </span>
              <span className="font-heading font-extrabold text-2xl text-ink">
                {franchiseRef}
              </span>
            </div>
          </div>
        ) : (
          /* Form */
          <div className="rounded-card bg-surface shadow-card border border-black/8 p-6 sm:p-10 space-y-6">
            <h3 className="font-heading font-extrabold text-xl text-ink">
              {t.franFormTitle}
            </h3>

            {errorMsg && (
              <div className="p-4 rounded-xl bg-danger/10 border border-danger/20 text-danger text-sm font-medium">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    {t.mobileNumber} *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    {t.preferredCityLoc} *
                  </label>
                  <input
                    type="text"
                    value={preferredLocation}
                    onChange={(e) => setPreferredLocation(e.target.value)}
                    placeholder="E.g. Kompally, Medchal, Warangal"
                    className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                  {t.businessExp} *
                </label>
                <input
                  type="text"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  placeholder="E.g. 5 years running logistics retail center or automotive service"
                  className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    {t.investRange} *
                  </label>
                  <select
                    value={investmentRange}
                    onChange={(e) => setInvestmentRange(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium bg-white"
                  >
                    <option value="Below ₹1 lakh">{t.investOpt1}</option>
                    <option value="₹1–5 lakh">{t.investOpt2}</option>
                    <option value="₹5–25 lakh">{t.investOpt3}</option>
                    <option value="Above ₹25 lakh">{t.investOpt4}</option>
                    <option value="Prefer not to say">{t.investOpt5}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    {t.facilityLabel} *
                  </label>
                  <select
                    value={facility}
                    onChange={(e) => setFacility(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium bg-white"
                  >
                    <option value="Own commercial office/shop">{t.facOwn}</option>
                    <option value="Rented office space ready">{t.facRented}</option>
                    <option value="Planning to arrange space">{t.facArranging}</option>
                    <option value="Not available now">{t.facNotAvail}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                  {t.messageLabel}
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details regarding your space, local network, or questions..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                />
              </div>

              {/* Disclaimer Notice */}
              <div className="p-4 rounded-xl bg-canvas border border-black/8 text-xs text-ink-muted leading-relaxed flex items-start gap-2.5">
                <ShieldAlert className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>
                  ShopNex operates independently as a delivery workforce coordination network. Franchise partnership is subject to regional demand and mutual agreement.
                </span>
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
                    I confirm the information provided is accurate and authorize ShopNex commercial team to contact me.
                  </span>
                </label>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:flex-1 py-3.5 rounded-pill bg-brand hover:bg-brand-hover text-white font-extrabold text-sm shadow-soft transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <span>{t.submitFranchiseBtn}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${EMAIL_ADDRESS}?subject=Franchise%20Inquiry%20ShopNex`}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-pill bg-white hover:bg-black/5 text-ink font-semibold text-sm border border-black/10 flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4 text-accent" />
                  <span>{t.emailShopNexBtn}</span>
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
