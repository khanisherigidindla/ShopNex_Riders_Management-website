import React, { useState } from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { api } from '../../lib/api';
import { PHONE_NUMBER, EMAIL_ADDRESS, getWhatsAppUrl } from '../../lib/whatsapp';
import {
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Send,
  CheckCircle2,
} from 'lucide-react';

export const Contact: React.FC = () => {
  const { lang, t } = useTranslation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const waUrl = getWhatsAppUrl({ context: 'general', lang });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.submitContactMessage({
        name: name.trim(),
        email: email.trim() || undefined,
        phone: phone.trim() || undefined,
        message: message.trim(),
      });
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Dark Contact Information Card */}
          <div className="lg:col-span-5 rounded-card bg-ink text-white p-8 sm:p-10 shadow-floating space-y-8">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-accent block mb-2">
                Get in Touch
              </span>
              <h2 className="font-heading font-extrabold text-3xl text-white">
                {t.contactCardTitle}
              </h2>
              <p className="text-sm text-white/70 mt-2 leading-relaxed">
                Reach out to our operations hub in Hyderabad. We assist delivery candidates, coordinators, and prospective partners.
              </p>
            </div>

            <div className="space-y-6 pt-2">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
                className="flex items-center gap-4 text-white hover:text-accent transition-colors group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/10 group-hover:bg-accent/20 flex items-center justify-center shrink-0 transition-colors">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <span className="text-xs text-white/50 block">Phone Helpline</span>
                  <span className="font-heading font-bold text-base">{PHONE_NUMBER}</span>
                </div>
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-white hover:text-whatsapp transition-colors group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/10 group-hover:bg-whatsapp/20 flex items-center justify-center shrink-0 transition-colors">
                  <MessageSquare className="w-5 h-5 text-whatsapp" />
                </div>
                <div>
                  <span className="text-xs text-white/50 block">WhatsApp Chat</span>
                  <span className="font-heading font-bold text-base">{PHONE_NUMBER}</span>
                </div>
              </a>

              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="flex items-center gap-4 text-white hover:text-accent transition-colors group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/10 group-hover:bg-accent/20 flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-5 h-5 text-brand-hover" />
                </div>
                <div>
                  <span className="text-xs text-white/50 block">Official Email</span>
                  <span className="font-heading font-bold text-sm sm:text-base">{EMAIL_ADDRESS}</span>
                </div>
              </a>

              <div className="flex items-center gap-4 text-white/80">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-white/50" />
                </div>
                <div>
                  <span className="text-xs text-white/50 block">Headquarters</span>
                  <span className="font-heading font-medium text-sm">Hyderabad, Telangana, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Send Message Form */}
          <div className="lg:col-span-7 rounded-card bg-surface p-8 sm:p-10 shadow-card border border-black/8">
            <h3 className="font-heading font-extrabold text-2xl text-ink mb-2">
              {t.sendMessageTitle}
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted mb-6">
              Have questions regarding delivery onboarding, franchise centers, or partnerships? Leave your message below.
            </p>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-heading font-bold text-lg text-emerald-900">Message Sent Successfully!</h4>
                <p className="text-xs text-emerald-700">Thank you for reaching out. Our team will respond shortly.</p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="px-4 py-2 rounded-full bg-emerald-600 text-white text-xs font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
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
                      {t.mobileNumber}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit number"
                      maxLength={10}
                      className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                    Message *
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your query or message here..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-black/15 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm font-medium"
                    required
                  />
                </div>

                {/* Vibrant and responsive submit button (not faded) */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-pill bg-brand hover:bg-brand-hover text-white font-extrabold text-sm shadow-soft hover:shadow-floating transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{t.sendBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
