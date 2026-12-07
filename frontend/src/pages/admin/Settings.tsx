import React, { useState } from 'react';
import { mockStore } from '../../lib/mockStore';
import { Settings as SettingsIcon, Check, Phone, MessageSquare, Mail, MapPin } from 'lucide-react';

export const Settings: React.FC = () => {
  const current = mockStore.getSettings();

  const [phone, setPhone] = useState(current.contact_phone);
  const [wa, setWa] = useState(current.whatsapp_number);
  const [email, setEmail] = useState(current.contact_email);
  const [address, setAddress] = useState(current.address);
  const [smsEnabled, setSmsEnabled] = useState(current.sms_enabled);
  const [waEnabled, setWaEnabled] = useState(current.whatsapp_enabled);
  const [maintenance, setMaintenance] = useState(current.maintenance_mode);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mockStore.updateSettings({
      contact_phone: phone,
      whatsapp_number: wa,
      contact_email: email,
      address,
      sms_enabled: smsEnabled,
      whatsapp_enabled: waEnabled,
      maintenance_mode: maintenance,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
            System & Contact Settings
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted">
            Configure official business contact numbers, automated messaging providers, and platform toggles.
          </p>
        </div>

        {saved && (
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full flex items-center gap-1 border border-emerald-200">
            <Check className="w-3.5 h-3.5" />
            <span>Settings Updated</span>
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
        {/* Core Contact Details */}
        <div className="p-6 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
          <h3 className="font-heading font-extrabold text-lg text-ink">
            Official Business Contact Info
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">
                Customer Support Phone *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">
                WhatsApp Business Number *
              </label>
              <div className="relative">
                <MessageSquare className="w-4 h-4 text-whatsapp absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={wa}
                  onChange={(e) => setWa(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">
                Official Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">
                Headquarters Address
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-black/15 text-xs font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Messaging Providers & Platform Switches */}
        <div className="p-6 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
          <h3 className="font-heading font-extrabold text-lg text-ink">
            Gateway Switches & Operations
          </h3>

          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-canvas border border-black/5">
              <div>
                <span className="font-bold text-ink block">SMS Gateway (MSG91)</span>
                <span className="text-ink-muted">Send automatic confirmation and OTP SMS</span>
              </div>
              <input
                type="checkbox"
                checked={smsEnabled}
                onChange={(e) => setSmsEnabled(e.target.checked)}
                className="w-4 h-4 text-brand rounded"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-canvas border border-black/5">
              <div>
                <span className="font-bold text-ink block">WhatsApp Business Cloud API</span>
                <span className="text-ink-muted">Automated broadcast notifications</span>
              </div>
              <input
                type="checkbox"
                checked={waEnabled}
                onChange={(e) => setWaEnabled(e.target.checked)}
                className="w-4 h-4 text-brand rounded"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-canvas border border-black/5">
              <div>
                <span className="font-bold text-rose-600 block">Maintenance Mode</span>
                <span className="text-ink-muted">Display maintenance alert to public visitors</span>
              </div>
              <input
                type="checkbox"
                checked={maintenance}
                onChange={(e) => setMaintenance(e.target.checked)}
                className="w-4 h-4 text-rose-600 rounded"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-8 py-3 rounded-pill bg-brand hover:bg-brand-hover text-white font-extrabold text-sm shadow-soft transition-all active:scale-95"
          >
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
};
