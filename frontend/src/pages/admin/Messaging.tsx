import React, { useState, useEffect } from 'react';
import { mockStore } from '../../lib/mockStore';
import { MessageItem } from '../../lib/types';
import {
  Send,
  MessageSquare,
  Users,
  CheckCircle2,
  Clock,
  Sparkles,
  Filter,
  Copy,
} from 'lucide-react';

export const Messaging: React.FC = () => {
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [channel, setChannel] = useState<'sms' | 'whatsapp'>('sms');
  const [targetArea, setTargetArea] = useState('all');
  const [targetVehicle, setTargetVehicle] = useState('all');

  const [bodyEn, setBodyEn] = useState(
    'Hello {name}, delivery vacancies are now open in {area}! Please visit your rider portal or contact your coordinator.'
  );
  const [bodyTe, setBodyTe] = useState(
    'నమస్కారం {name}, {area}లో డెలివరీ ఖాళీలు అందుబాటులో ఉన్నాయి! వివరాలకు మీ పోర్టల్‌ని చూడండి.'
  );

  const [targetCount, setTargetCount] = useState(40);
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const loadMessages = () => {
    setMessages(mockStore.getMessages());
  };

  useEffect(() => {
    loadMessages();
  }, []);

  // Recalculate recipient count when audience filter changes
  useEffect(() => {
    const allRiders = mockStore.getRiders().riders;
    let filtered = allRiders.filter((r) => r.is_active);
    if (targetArea !== 'all') {
      filtered = filtered.filter((r) => r.application?.preferred_area.toLowerCase() === targetArea.toLowerCase());
    }
    if (targetVehicle !== 'all') {
      filtered = filtered.filter((r) => r.vehicle === targetVehicle);
    }
    setTargetCount(filtered.length);
  }, [targetArea, targetVehicle]);

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bodyEn.trim() || !bodyTe.trim()) return;

    setSending(true);
    setTimeout(() => {
      mockStore.sendMessage({
        channel,
        body_en: bodyEn,
        body_te: bodyTe,
        audience: { area: targetArea, vehicle: targetVehicle },
        targetCount,
      });

      setSending(false);
      setSentSuccess(true);
      loadMessages();

      setTimeout(() => setSentSuccess(false), 3000);
    }, 600);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
          Messaging Hub & Broadcast Centre
        </h1>
        <p className="text-xs sm:text-sm text-ink-muted">
          Broadcast SMS announcements and official WhatsApp template alerts to riders across Hyderabad.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Compose Form */}
        <div className="lg:col-span-7 rounded-card bg-surface p-6 sm:p-8 shadow-card border border-black/8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-black/8">
            <h3 className="font-heading font-extrabold text-xl text-ink flex items-center gap-2">
              <Send className="w-5 h-5 text-brand" />
              <span>Compose Broadcast</span>
            </h3>

            {/* Channel Switch */}
            <div className="flex p-1 rounded-full bg-canvas border border-black/10 text-xs font-bold">
              <button
                type="button"
                onClick={() => setChannel('sms')}
                className={`px-3 py-1 rounded-full transition-all ${
                  channel === 'sms' ? 'bg-brand text-white shadow-soft' : 'text-ink-muted'
                }`}
              >
                SMS (MSG91)
              </button>
              <button
                type="button"
                onClick={() => setChannel('whatsapp')}
                className={`px-3 py-1 rounded-full transition-all ${
                  channel === 'whatsapp' ? 'bg-whatsapp text-white shadow-soft' : 'text-ink-muted'
                }`}
              >
                WhatsApp API
              </button>
            </div>
          </div>

          <form onSubmit={handleSendBroadcast} className="space-y-5">
            {/* Audience Filtering */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1">Target Area</label>
                <select
                  value={targetArea}
                  onChange={(e) => setTargetArea(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium bg-white"
                >
                  <option value="all">All Areas in Hyderabad</option>
                  <option value="Uppal">Uppal</option>
                  <option value="Vidyanagar">Vidyanagar</option>
                  <option value="LB Nagar">LB Nagar</option>
                  <option value="Kukatpally">Kukatpally</option>
                  <option value="Gachibowli">Gachibowli</option>
                  <option value="Secunderabad">Secunderabad</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1">Target Vehicle</label>
                <select
                  value={targetVehicle}
                  onChange={(e) => setTargetVehicle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium bg-white"
                >
                  <option value="all">All Vehicles</option>
                  <option value="bike">Bikes Only</option>
                  <option value="scooter">Scooters Only</option>
                  <option value="bicycle">Bicycles Only</option>
                </select>
              </div>
            </div>

            {/* Audience Summary Box */}
            <div className="p-3.5 rounded-xl bg-brand-soft/60 border border-brand/20 flex items-center justify-between text-xs">
              <span className="font-semibold text-ink">Estimated Recipients:</span>
              <span className="font-heading font-extrabold text-brand text-sm">
                {targetCount} Active Riders
              </span>
            </div>

            {/* Template Variables Helper */}
            <div className="flex items-center gap-2 text-[11px] text-ink-muted">
              <span>Dynamic Tags:</span>
              <button
                type="button"
                onClick={() => setBodyEn((p) => p + ' {name}')}
                className="bg-black/5 hover:bg-black/10 px-2 py-0.5 rounded font-mono font-bold text-brand"
              >
                {'{name}'}
              </button>
              <button
                type="button"
                onClick={() => setBodyEn((p) => p + ' {area}')}
                className="bg-black/5 hover:bg-black/10 px-2 py-0.5 rounded font-mono font-bold text-brand"
              >
                {'{area}'}
              </button>
              <button
                type="button"
                onClick={() => setBodyEn((p) => p + ' {ref}')}
                className="bg-black/5 hover:bg-black/10 px-2 py-0.5 rounded font-mono font-bold text-brand"
              >
                {'{ref}'}
              </button>
            </div>

            {/* English Body */}
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">
                English Message Body *
              </label>
              <textarea
                value={bodyEn}
                onChange={(e) => setBodyEn(e.target.value)}
                rows={3}
                className="w-full p-3 rounded-xl border border-black/15 text-xs font-medium focus:border-brand outline-none"
                required
              />
            </div>

            {/* Telugu Body */}
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">
                Telugu Message Body *
              </label>
              <textarea
                value={bodyTe}
                onChange={(e) => setBodyTe(e.target.value)}
                rows={3}
                className="w-full p-3 rounded-xl border border-black/15 text-xs font-medium font-telugu focus:border-brand outline-none"
                required
              />
            </div>

            {sentSuccess && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Broadcast dispatched! Recorded in recipient inboxes and delivery log.</span>
              </div>
            )}

            <button
              type="submit"
              disabled={sending || targetCount === 0}
              className="w-full py-3.5 rounded-pill bg-brand hover:bg-brand-hover text-white font-extrabold text-sm shadow-soft transition-all active:scale-95 disabled:opacity-40 flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{sending ? 'Dispatching Broadcast...' : `Dispatch Broadcast to ${targetCount} Riders`}</span>
            </button>
          </form>
        </div>

        {/* Broadcast History & Delivery Log */}
        <div className="lg:col-span-5 rounded-card bg-surface p-6 sm:p-8 shadow-card border border-black/8 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-black/8">
            <h3 className="font-heading font-extrabold text-lg text-ink">
              Broadcast Delivery History
            </h3>
            <span className="text-xs text-ink-muted">{messages.length} Dispatches</span>
          </div>

          {messages.length === 0 ? (
            <p className="text-xs text-ink-muted py-12 text-center">
              No broadcasts sent yet. Compose your first announcement above.
            </p>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {messages.map((m) => (
                <div key={m.id} className="p-4 rounded-xl bg-canvas border border-black/5 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-brand uppercase text-[10px] bg-brand-soft px-2 py-0.5 rounded">
                      {m.channel}
                    </span>
                    <span className="text-ink-muted text-[10px]">
                      {new Date(m.created_at).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                    </span>
                  </div>

                  <p className="text-ink font-medium leading-relaxed">{m.body_en}</p>
                  <p className="text-ink-muted font-telugu text-[11px] leading-relaxed pt-1 border-t border-black/5">
                    {m.body_te}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-ink-muted pt-1">
                    <span>Recipients: <b>{m.recipients_count || 1}</b></span>
                    <span className="text-emerald-600 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Delivered</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
