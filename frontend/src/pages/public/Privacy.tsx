import React from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { ShieldCheck, Lock, Eye, Trash2, Mail } from 'lucide-react';
import { EMAIL_ADDRESS } from '../../lib/whatsapp';

export const Privacy: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand bg-brand-soft px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Data Protection</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-ink">
            {t.navPrivacy}
          </h1>
          <p className="text-xs text-ink-muted">Last updated: January 2026</p>
        </div>

        <div className="rounded-card bg-surface p-8 sm:p-10 shadow-card border border-black/8 space-y-8 text-sm text-ink-muted leading-relaxed">
          <section className="space-y-2">
            <h3 className="font-heading font-bold text-lg text-ink flex items-center gap-2">
              <Eye className="w-5 h-5 text-brand" />
              <span>1. What We Collect</span>
            </h3>
            <p>
              When you submit a rider application, associate registration, or support request, ShopNex collects basic operational details including your name, mobile phone number, preferred working area, vehicle availability, and driving licence status. We do not collect banking passwords, Aadhaar OTPs, or financial secrets.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-heading font-bold text-lg text-ink flex items-center gap-2">
              <Lock className="w-5 h-5 text-accent" />
              <span>2. How We Use Your Information</span>
            </h3>
            <p>
              Your contact details are used strictly to coordinate delivery recruitment openings, verify local area vacancy fit, provide SMS/WhatsApp status notifications, and guide you to delivery platform hubs. We do not sell your personal data to external advertisers.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-heading font-bold text-lg text-ink">
              3. Who Can See Your Information
            </h3>
            <p>
              Access to applicant data is restricted to authenticated ShopNex operations personnel and designated local Area Coordinators. When an associate shares their referral link, candidate names and phone numbers are permanently masked (e.g. "Ravi K. · ******4735") to protect applicant privacy.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-heading font-bold text-lg text-ink">
              4. Cookies & Language Preferences
            </h3>
            <p>
              We use minimal browser storage strictly to remember your language preference (English or Telugu), maintain secure authenticated sessions, and respect your 24-hour dismissal of promotional banners.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-heading font-bold text-lg text-ink flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-rose-600" />
              <span>5. Data Deletion Requests</span>
            </h3>
            <p>
              You have the right to request the complete erasure of your rider or associate profile from our active databases at any time. Simply send an email with your registered phone number to{' '}
              <a href={`mailto:${EMAIL_ADDRESS}`} className="text-brand font-semibold underline">
                {EMAIL_ADDRESS}
              </a>
              , and our team will erase your profile within 48 hours.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
