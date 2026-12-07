import React, { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useTranslation } from '../../i18n/LanguageContext';
import { api } from '../../lib/api';
import { LocationItem, VehicleType } from '../../lib/types';
import { StatusPill } from '../../components/site/StatusPill';
import { StickyActions } from '../../components/site/StickyActions';
import { AdSlot } from '../../components/site/AdSlot';
import { getWhatsAppUrl, PHONE_NUMBER } from '../../lib/whatsapp';
import {
  MapPin,
  Users,
  CheckCircle2,
  Phone,
  MessageSquare,
  ArrowRight,
  ArrowLeft,
  Copy,
  Check,
  Bike,
  Car,
  HelpCircle,
  ShieldCheck,
  Smartphone,
  Calendar,
  Share2,
  Bell,
} from 'lucide-react';

export const AreaPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const { lang, t } = useTranslation();

  const [location, setLocation] = useState<LocationItem | null>(null);
  const [loading, setLoading] = useState(true);

  // Apply Wizard State
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredArea, setPreferredArea] = useState('');
  const [vehicle, setVehicle] = useState<VehicleType>('bike');
  const [is18Plus, setIs18Plus] = useState(true);
  const [hasLicence, setHasLicence] = useState(true);
  const [hasSmartphone, setHasSmartphone] = useState(true);
  const [experience, setExperience] = useState('');
  const [extraInfo, setExtraInfo] = useState('');
  const [source, setSource] = useState(searchParams.get('src') || 'website');
  const [consent, setConsent] = useState(false);

  // Waitlist state for paused/closed areas
  const [waitlistPhone, setWaitlistPhone] = useState('');
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    api.getLocations().then((locs) => {
      const found = locs.find((l) => l.id === id);
      if (found) {
        setLocation(found);
        setPreferredArea(found.name_en);
      }
      setLoading(false);
    });
  }, [id]);

  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10 || !/^[6-9]/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid 10-digit mobile number starting with 6-9');
      return;
    }
    setStep(2);
  };

  const handleNextStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setErrorMsg('Please confirm your consent to submit the application');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await api.submitApplication({
        name: fullName.trim(),
        phone: phone.replace(/\D/g, ''),
        preferred_area: preferredArea || location?.name_en || 'Uppal',
        vehicle,
        has_licence: hasLicence,
        has_smartphone: hasSmartphone,
        is_18_plus: is18Plus,
        experience,
        extra_info: extraInfo,
        source: searchParams.get('src') || source,
        referral_associate_id: searchParams.get('ref') || undefined,
      });

      setSubmittedRef(res.reference);
      setIsDuplicate(res.is_duplicate);

      // Trigger Confetti!
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#5B3DF5', '#FF8A00', '#16A34A', '#EEEBFF'],
        });
      } catch (e) {
        // ignore
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyRef = () => {
    if (!submittedRef) return;
    navigator.clipboard.writeText(submittedRef);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = waitlistPhone.replace(/\D/g, '');
    if (clean.length === 10) {
      setWaitlistSubmitted(true);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="w-12 h-12 rounded-full border-4 border-brand border-t-transparent animate-spin mx-auto mb-4" />
        <p className="text-sm font-semibold text-ink-muted">{t.loading}</p>
      </div>
    );
  }

  if (!location) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold font-heading text-ink">Location Not Found</h2>
        <p className="text-sm text-ink-muted">The requested recruitment zone does not exist or has been retired.</p>
        <Link to="/jobs" className="inline-block px-5 py-2.5 rounded-pill bg-brand text-white font-semibold text-sm">
          Browse All Open Areas
        </Link>
      </div>
    );
  }

  const areaName = lang === 'te' ? location.name_te || location.name_en : location.name_en;
  const publicNote = lang === 'te' ? location.note_te || location.note_en : location.note_en;
  const isOpen = location.status === 'open';
  const waUrl = getWhatsAppUrl({ context: 'area', lang, area: areaName });

  const vehicleOptions: { type: VehicleType; label: string; icon: any }[] = [
    { type: 'bike', label: t.vehicleBike, icon: Bike },
    { type: 'scooter', label: t.vehicleScooter, icon: Bike },
    { type: 'bicycle', label: t.vehicleBicycle, icon: Bike },
    { type: 'car', label: t.vehicleCar, icon: Car },
    { type: 'none', label: t.vehicleNone, icon: HelpCircle },
    { type: 'other', label: t.vehicleOther, icon: HelpCircle },
  ];

  return (
    <div className="w-full pb-20">
      {/* Sticky Action Bar on mobile */}
      <StickyActions
        areaName={areaName}
        isOpen={isOpen}
        onApplyClick={() => {
          const el = document.getElementById('apply-form-container');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Top Banner Ad */}
      <AdSlot slot="top_banner" pagePath="/jobs/:id" />

      {/* Header Info Banner */}
      <div className="bg-mesh-hero border-b border-black/5 py-10 md:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Link to="/jobs" className="text-xs font-semibold text-brand hover:underline flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All Locations</span>
                </Link>
                <span className="text-black/20">/</span>
                <span className="text-xs text-ink-muted">{location.city}</span>
              </div>

              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-ink">
                {areaName} <span className="text-accent">Recruitment</span>
              </h1>

              {publicNote && (
                <p className="text-sm text-ink-muted max-w-xl leading-relaxed">
                  {publicNote}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold text-ink-muted">
                <StatusPill status={location.status} size="lg" />
                <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-full border border-black/8 shadow-2xs">
                  <Users className="w-3.5 h-3.5 text-brand" />
                  <span>{location.capacity} Target Riders</span>
                </span>
                <span className="flex items-center gap-1 bg-white px-3 py-1 rounded-full border border-black/8 shadow-2xs">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                  <span>{location.city}</span>
                </span>
              </div>
            </div>

            {/* Direct Connect Buttons */}
            <div className="flex flex-row sm:flex-col gap-2 shrink-0">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-pill bg-whatsapp/15 hover:bg-whatsapp text-whatsapp hover:text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-2xs"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Coordinator</span>
              </a>

              <a
                href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
                className="px-4 py-2.5 rounded-pill bg-white hover:bg-black/5 text-ink font-semibold text-xs sm:text-sm border border-black/10 flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-brand" />
                <span>Call Helpline</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div id="apply-form-container" className="max-w-3xl mx-auto px-4 sm:px-6 pt-10">
        {/* If Paused or Closed -> Show Waitlist Form */}
        {!isOpen ? (
          <div className="rounded-card bg-surface p-8 shadow-card border border-black/8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
              <Bell className="w-8 h-8" />
            </div>

            <div className="space-y-2 max-w-md mx-auto">
              <h3 className="font-heading font-extrabold text-2xl text-ink">
                Recruitment Temporarily Closed for {areaName}
              </h3>
              <p className="text-sm text-ink-muted">
                This area has reached maximum capacity or is paused for the current batch. Enter your mobile number to get an instant SMS when applications reopen.
              </p>
            </div>

            {waitlistSubmitted ? (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold max-w-md mx-auto flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>You’re on the waitlist! We will notify you via SMS.</span>
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="max-w-md mx-auto flex gap-2">
                <input
                  type="tel"
                  value={waitlistPhone}
                  onChange={(e) => setWaitlistPhone(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  maxLength={10}
                  className="flex-1 px-4 py-3 rounded-xl border border-black/15 text-sm focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-pill bg-accent hover:bg-accent-hover text-white font-bold text-sm shadow-soft transition-all active:scale-95"
                >
                  Notify Me
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-black/5">
              <Link to="/jobs" className="text-sm font-semibold text-brand hover:underline">
                View other open areas with active vacancies →
              </Link>
            </div>
          </div>
        ) : submittedRef ? (
          /* Success Screen with Confetti */
          <div className="rounded-card bg-surface p-8 sm:p-12 shadow-card border border-brand/20 text-center space-y-6 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-soft">
              <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
                {t.successTitle}
              </h2>
              <p className="text-sm text-ink-muted max-w-md mx-auto">
                {isDuplicate
                  ? 'We found your existing active application for this area. Your reference number is shown below:'
                  : t.successSub}
              </p>
            </div>

            {/* Reference Box */}
            <div className="p-6 rounded-2xl bg-brand-soft/70 border border-brand/20 max-w-sm mx-auto space-y-3">
              <span className="text-xs uppercase font-bold tracking-wider text-brand block">
                {t.successRefLabel}
              </span>
              <div className="flex items-center justify-center gap-3">
                <span className="font-heading font-extrabold text-3xl sm:text-4xl text-ink tracking-tight">
                  {submittedRef}
                </span>
                <button
                  onClick={handleCopyRef}
                  className="p-2 rounded-xl bg-white text-brand hover:bg-brand hover:text-white shadow-2xs transition-colors"
                  title="Copy reference"
                >
                  {copied ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
              {copied && <span className="text-xs text-emerald-600 font-bold block">{t.copiedBtn}</span>}
            </div>

            {/* Next Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <Link
                to={`/track?ref=${submittedRef}`}
                className="w-full sm:w-auto px-6 py-3 rounded-pill bg-brand hover:bg-brand-hover text-white font-bold text-sm shadow-soft transition-all"
              >
                {t.trackAppBtn}
              </Link>

              <Link
                to="/login"
                className="w-full sm:w-auto px-6 py-3 rounded-pill bg-white hover:bg-black/5 text-ink font-semibold text-sm border border-black/10 transition-colors"
              >
                Login to Rider Portal
              </Link>
            </div>

            {/* WhatsApp Share Button */}
            <div className="pt-4 border-t border-black/5">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `I applied for a delivery rider job with ShopNex in ${areaName}! Apply free at https://shopnex.in/jobs/${id}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-whatsapp hover:underline"
              >
                <Share2 className="w-4 h-4" />
                <span>{t.shareWhatsApp}</span>
              </a>
            </div>
          </div>
        ) : (
          /* 3-Step Apply Wizard */
          <div className="rounded-card bg-surface shadow-card border border-black/8 overflow-hidden">
            {/* Wizard Header Progress Bar */}
            <div className="p-6 bg-gradient-to-r from-brand to-brand-hover text-white">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider mb-2">
                <span>{t.applyTitle}</span>
                <span>Step {step} of 3</span>
              </div>
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-300 rounded-full"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            {errorMsg && (
              <div className="m-6 p-4 rounded-xl bg-danger/10 border border-danger/20 text-danger text-sm font-medium">
                {errorMsg}
              </div>
            )}

            {/* Step 1: Basic Info */}
            {step === 1 && (
              <form onSubmit={handleNextStep1} className="p-6 sm:p-8 space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    {t.fullName} *
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.fullNamePlaceholder}
                    className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                    required
                  />
                </div>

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
                      placeholder={t.mobilePlaceholder}
                      maxLength={10}
                      inputMode="numeric"
                      className="w-full pl-14 pr-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                      required
                    />
                  </div>
                  <p className="text-[11px] text-ink-muted mt-1">
                    We will send an SMS confirmation and login OTP to this number.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    {t.preferredArea} *
                  </label>
                  <input
                    type="text"
                    value={preferredArea}
                    onChange={(e) => setPreferredArea(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-black/15 bg-black/5 text-ink text-sm font-medium"
                    readOnly
                  />
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-pill bg-brand hover:bg-brand-hover text-white font-bold text-sm shadow-soft flex items-center gap-2 active:scale-95 transition-all"
                  >
                    <span>Continue to Vehicle Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* Step 2: Vehicle & Toggles (Fixing the duplicate licence bug!) */}
            {step === 2 && (
              <form onSubmit={handleNextStep2} className="p-6 sm:p-8 space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-3">
                    {t.vehicleType} *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {vehicleOptions.map((opt) => {
                      const selected = vehicle === opt.type;
                      return (
                        <button
                          key={opt.type}
                          type="button"
                          onClick={() => setVehicle(opt.type)}
                          className={`p-4 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                            selected
                              ? 'border-brand bg-brand-soft/60 text-brand font-bold ring-2 ring-brand/30 shadow-xs'
                              : 'border-black/10 bg-white text-ink hover:border-black/25'
                          }`}
                        >
                          <opt.icon className={`w-6 h-6 ${selected ? 'text-brand' : 'text-ink-muted'}`} />
                          <span className="text-xs">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Yes/No Toggles: Each question asked exactly once */}
                <div className="space-y-4 pt-4 border-t border-black/10">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-canvas border border-black/5">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="w-5 h-5 text-brand" />
                      <span className="text-sm font-semibold text-ink">{t.is18Plus}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setIs18Plus(true)}
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          is18Plus ? 'bg-brand text-white' : 'bg-white border text-ink-muted'
                        }`}
                      >
                        {t.yes}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIs18Plus(false)}
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          !is18Plus ? 'bg-danger text-white' : 'bg-white border text-ink-muted'
                        }`}
                      >
                        {t.no}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-canvas border border-black/5">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-5 h-5 text-accent" />
                      <span className="text-sm font-semibold text-ink">{t.hasLicence}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setHasLicence(true)}
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          hasLicence ? 'bg-brand text-white' : 'bg-white border text-ink-muted'
                        }`}
                      >
                        {t.yes}
                      </button>
                      <button
                        type="button"
                        onClick={() => setHasLicence(false)}
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          !hasLicence ? 'bg-danger text-white' : 'bg-white border text-ink-muted'
                        }`}
                      >
                        {t.no}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-canvas border border-black/5">
                    <div className="flex items-center gap-2.5">
                      <Smartphone className="w-5 h-5 text-brand" />
                      <span className="text-sm font-semibold text-ink">{t.hasSmartphone}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setHasSmartphone(true)}
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          hasSmartphone ? 'bg-brand text-white' : 'bg-white border text-ink-muted'
                        }`}
                      >
                        {t.yes}
                      </button>
                      <button
                        type="button"
                        onClick={() => setHasSmartphone(false)}
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          !hasSmartphone ? 'bg-danger text-white' : 'bg-white border text-ink-muted'
                        }`}
                      >
                        {t.no}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2.5 rounded-pill bg-white border border-black/10 text-ink text-sm font-semibold flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-3 rounded-pill bg-brand hover:bg-brand-hover text-white font-bold text-sm shadow-soft flex items-center gap-2 active:scale-95 transition-all"
                  >
                    <span>Continue to Step 3</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Experience, Source & Final Submit */}
            {step === 3 && (
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    {t.experienceLabel}
                  </label>
                  <input
                    type="text"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder={t.experiencePlaceholder}
                    className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    {t.extraInfoLabel}
                  </label>
                  <textarea
                    value={extraInfo}
                    onChange={(e) => setExtraInfo(e.target.value)}
                    placeholder={t.extraInfoPlaceholder}
                    rows={2}
                    className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    {t.sourceLabel}
                  </label>
                  <select
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium bg-white"
                  >
                    <option value="website">{t.sourceWebsite}</option>
                    <option value="instagram">{t.sourceInstagram}</option>
                    <option value="whatsapp">{t.sourceWhatsApp}</option>
                    <option value="qr_code">{t.sourceQrCode}</option>
                    <option value="associate">{t.sourceAssociate}</option>
                    <option value="other">{t.sourceOther}</option>
                  </select>
                </div>

                {/* Consent Checkbox */}
                <div className="p-4 rounded-2xl bg-canvas border border-black/8">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded text-brand focus:ring-brand"
                      required
                    />
                    <span className="text-xs text-ink-muted leading-relaxed">
                      {t.consentText}
                    </span>
                  </label>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-2.5 rounded-pill bg-white border border-black/10 text-ink text-sm font-semibold flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-8 py-3.5 rounded-pill bg-accent hover:bg-accent-hover text-white font-extrabold text-sm sm:text-base shadow-card hover:shadow-floating transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>{t.submitting}</span>
                      </>
                    ) : (
                      <>
                        <span>{t.submitApplicationBtn}</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
