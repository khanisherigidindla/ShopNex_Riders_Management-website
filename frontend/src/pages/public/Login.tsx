import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { api } from '../../lib/api';
import { PHONE_NUMBER, getWhatsAppUrl } from '../../lib/whatsapp';
import {
  Smartphone,
  KeyRound,
  ArrowRight,
  ShieldAlert,
  Phone,
  MessageSquare,
} from 'lucide-react';

export const Login: React.FC = () => {
  const { lang, t } = useTranslation();
  const navigate = useNavigate();

  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  const waUrl = getWhatsAppUrl({ context: 'general', lang });

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10 || !/^[6-9]/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid 10-digit mobile number starting with 6-9');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      await api.requestOtp(cleanPhone, 'rider_login');
      setStep('otp');
      setResendCooldown(30);
      const timer = setInterval(() => {
        setResendCooldown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setErrorMsg('Please enter the 6-digit OTP');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const res = await api.verifyOtp(phone.replace(/\D/g, ''), otp);
      if (!res.success) {
        setErrorMsg(res.message || 'Verification failed');
        return;
      }

      if (res.type === 'associate') {
        navigate('/associate/portal');
      } else {
        navigate('/rider/portal');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Incorrect OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full py-12 md:py-20 flex items-center justify-center">
      <div className="w-full max-w-md mx-auto px-4">
        {/* Card */}
        <div className="rounded-card bg-surface p-8 shadow-card border border-black/8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-brand-soft text-brand flex items-center justify-center mx-auto mb-3 shadow-xs">
              {step === 'phone' ? <Smartphone className="w-7 h-7" /> : <KeyRound className="w-7 h-7" />}
            </div>
            <h1 className="font-heading font-extrabold text-2xl text-ink">
              {t.loginTitle}
            </h1>
            <p className="text-xs text-ink-muted">
              {step === 'phone' ? t.loginSub : `Enter the 6-digit code sent to +91 ${phone}`}
            </p>
          </div>

          {errorMsg && (
            <div className="p-4 rounded-xl bg-danger/10 border border-danger/20 text-danger text-xs space-y-2">
              <div className="flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
              {errorMsg.toLowerCase().includes('disabled') && (
                <div className="pt-2 flex gap-2">
                  <a
                    href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
                    className="px-3 py-1 bg-white border border-danger/30 rounded-full text-xs font-bold text-danger flex items-center gap-1"
                  >
                    <Phone className="w-3 h-3" />
                    <span>Call Helpline</span>
                  </a>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 bg-whatsapp text-white rounded-full text-xs font-bold flex items-center gap-1"
                  >
                    <MessageSquare className="w-3 h-3" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              )}
            </div>
          )}

          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                  Mobile Number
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
                    inputMode="numeric"
                    className="w-full pl-14 pr-4 py-3.5 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-base font-bold text-ink tracking-wide"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-pill bg-brand hover:bg-brand-hover text-white font-extrabold text-sm shadow-soft transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? 'Sending OTP...' : (
                  <>
                    <span>{t.sendOtpBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5 text-center">
                  6-Digit OTP Code
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="6-digit OTP"
                  maxLength={6}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  className="w-full px-4 py-3.5 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-center font-mono font-extrabold text-2xl tracking-[0.5em] text-ink"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-pill bg-accent hover:bg-accent-hover text-white font-extrabold text-sm shadow-soft transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? 'Verifying...' : (
                  <>
                    <span>{t.verifyOtpBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-between text-xs pt-2">
                <button
                  type="button"
                  onClick={() => setStep('phone')}
                  className="text-ink-muted hover:underline"
                >
                  Change Number
                </button>

                {resendCooldown > 0 ? (
                  <span className="text-ink-muted">
                    Resend in {resendCooldown}s
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    className="text-brand font-bold hover:underline"
                  >
                    Resend OTP
                  </button>
                )}
              </div>
            </form>
          )}

          {/* Footer note */}
          <div className="pt-4 border-t border-black/5 text-center text-xs text-ink-muted">
            <span>Haven't applied yet? </span>
            <Link to="/jobs" className="text-brand font-bold hover:underline">
              Apply for a delivery job free →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
