import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ShieldCheck, KeyRound, QrCode, ArrowRight } from 'lucide-react';

export const AdminSetup: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get('token') || '';
  const email = searchParams.get('email') || 'owner@shopnex.in';

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [step, setStep] = useState<1 | 2>(1);
  const [errorMsg, setErrorMsg] = useState('');

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (password.length < 10) {
      setErrorMsg('Password must be at least 10 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    setStep(2);
  };

  const handleFinalizeSetup = (e: React.FormEvent) => {
    e.preventDefault();
    if (totpCode.length !== 6) {
      setErrorMsg('Please enter the 6-digit authenticator code.');
      return;
    }
    // Completed setup -> redirect to dashboard
    navigate('/sa/dashboard');
  };

  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-brand text-white flex items-center justify-center font-heading font-extrabold text-2xl mx-auto shadow-soft">
            <KeyRound className="w-7 h-7" />
          </div>
          <h1 className="font-heading font-extrabold text-2xl text-ink">
            Super Admin Handover & Setup
          </h1>
          <p className="text-xs text-ink-muted">
            Configure your master credentials for: <b>{email}</b>
          </p>
        </div>

        <div className="rounded-card bg-surface p-8 shadow-card border border-black/8 space-y-6">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-danger/10 border border-danger/20 text-danger text-xs font-medium">
              {errorMsg}
            </div>
          )}

          {step === 1 ? (
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs uppercase font-bold text-brand">Step 1 of 2</span>
                <h3 className="font-heading font-bold text-lg text-ink">Set Master Password</h3>
                <p className="text-xs text-ink-muted">
                  Choose a strong password (min 10 characters). You will use this with your authenticator app to log in.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">
                  New Password *
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 10 characters"
                  className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1">
                  Confirm New Password *
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-pill bg-brand hover:bg-brand-hover text-white font-extrabold text-sm shadow-soft transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Continue to 2FA Setup</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleFinalizeSetup} className="space-y-6">
              <div className="space-y-1">
                <span className="text-xs uppercase font-bold text-brand">Step 2 of 2</span>
                <h3 className="font-heading font-bold text-lg text-ink">Scan 2FA Authenticator QR</h3>
                <p className="text-xs text-ink-muted">
                  Scan this QR code with Google Authenticator or 1Password, then enter the 6-digit confirmation code.
                </p>
              </div>

              {/* QR Code Presentation Box */}
              <div className="p-4 bg-canvas rounded-2xl border border-black/10 flex flex-col items-center justify-center gap-2">
                <div className="w-36 h-36 bg-white p-2 rounded-xl border border-black/10 shadow-2xs flex items-center justify-center">
                  <QrCode className="w-28 h-28 text-brand" />
                </div>
                <span className="text-[11px] text-ink-muted">2FA secret will be generated by the authentication service.</span>
              </div>

              {/* Backup Codes */}
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2">
                <span className="font-bold uppercase tracking-wider">Emergency Backup Codes</span>
                <p>Backup codes must be generated and stored by the authentication service.</p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1 text-center">
                  Enter 6-Digit Authenticator Code
                </label>
                <input
                  type="text"
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="6-digit code"
                  maxLength={6}
                  className="w-full px-4 py-3 rounded-xl border border-black/15 text-center font-mono font-bold text-xl tracking-[0.3em] outline-none focus:border-brand"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-pill bg-accent hover:bg-accent-hover text-white font-extrabold text-sm shadow-soft transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Complete Setup & Enter Dashboard</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
