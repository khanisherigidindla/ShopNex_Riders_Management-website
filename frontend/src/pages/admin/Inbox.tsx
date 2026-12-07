import React, { useState, useEffect } from 'react';
import { mockStore } from '../../lib/mockStore';
import { SupportTicket, FranchiseEnquiry, ContactMessage } from '../../lib/types';
import { StatusPill } from '../../components/site/StatusPill';
import {
  Inbox as InboxIcon,
  HelpCircle,
  Building2,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle2,
  Clock,
  Send,
  X,
} from 'lucide-react';

export const Inbox: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tickets' | 'franchise' | 'contacts'>('tickets');
  const [data, setData] = useState<{
    tickets: SupportTicket[];
    franchise: FranchiseEnquiry[];
    contacts: ContactMessage[];
  }>({ tickets: [], franchise: [], contacts: [] });

  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  const [itemType, setItemType] = useState<'ticket' | 'franchise' | 'contact'>('ticket');
  const [internalNote, setInternalNote] = useState('');
  const [resolutionNote, setResolutionNote] = useState('');

  const loadInbox = () => {
    setData(mockStore.getInbox());
  };

  useEffect(() => {
    loadInbox();
  }, []);

  const openItem = (item: any, type: 'ticket' | 'franchise' | 'contact') => {
    setSelectedItem(item);
    setItemType(type);
    setInternalNote(item.internal_notes || '');
    setResolutionNote(item.resolution_note || '');
  };

  const handleSaveNotes = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;

    if (itemType === 'ticket') {
      mockStore.updateTicket(selectedItem.id, {
        internal_notes: internalNote,
        resolution_note: resolutionNote,
        status: resolutionNote ? 'Resolved' : selectedItem.status,
      });
    } else if (itemType === 'franchise') {
      mockStore.updateFranchise(selectedItem.id, {
        internal_notes: internalNote,
      });
    } else if (itemType === 'contact') {
      mockStore.updateContact(selectedItem.id, {
        internal_notes: internalNote,
        status: 'replied',
      });
    }

    setSelectedItem(null);
    loadInbox();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
            Unified Communication Inbox
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted">
            Triage rider support queries, qualify commercial franchise leads, and review public contact enquiries.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex p-1.5 rounded-full bg-surface border border-black/10 max-w-lg shadow-2xs">
        <button
          onClick={() => setActiveTab('tickets')}
          className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'tickets' ? 'bg-brand text-white shadow-soft' : 'text-ink-muted hover:text-ink'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Support Tickets ({data.tickets.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('franchise')}
          className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'franchise' ? 'bg-brand text-white shadow-soft' : 'text-ink-muted hover:text-ink'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Franchise Leads ({data.franchise.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('contacts')}
          className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'contacts' ? 'bg-brand text-white shadow-soft' : 'text-ink-muted hover:text-ink'
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>Messages ({data.contacts.length})</span>
        </button>
      </div>

      {/* Content Stream */}
      <div className="rounded-card bg-surface shadow-card border border-black/8 overflow-hidden">
        {activeTab === 'tickets' && (
          <div className="divide-y divide-black/5">
            {data.tickets.map((t) => (
              <div key={t.id} className="p-5 hover:bg-canvas/60 transition-colors flex items-start justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-brand">{t.reference}</span>
                    <span className="text-xs font-semibold text-ink">· {t.name}</span>
                    {t.phone && <span className="text-xs text-ink-muted">(+91 {t.phone})</span>}
                    <StatusPill status={t.status} size="sm" />
                  </div>
                  <h4 className="font-heading font-bold text-sm text-ink">{t.category}</h4>
                  <p className="text-xs text-ink-muted leading-relaxed line-clamp-2">{t.message}</p>
                  {t.resolution_note && (
                    <p className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium inline-block">
                      <b>Resolution:</b> {t.resolution_note}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => openItem(t, 'ticket')}
                    className="px-3 py-1.5 rounded-full bg-brand-soft text-brand font-bold text-xs hover:bg-brand hover:text-white transition-colors"
                  >
                    Manage & Resolve
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'franchise' && (
          <div className="divide-y divide-black/5">
            {data.franchise.map((f) => (
              <div key={f.id} className="p-5 hover:bg-canvas/60 transition-colors flex items-start justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-accent">{f.reference}</span>
                    <span className="text-xs font-bold text-ink">{f.name}</span>
                    <span className="text-xs text-ink-muted">(+91 {f.phone})</span>
                    <StatusPill status={f.status} size="sm" />
                  </div>
                  <p className="text-xs text-ink">
                    <b>Location:</b> {f.preferred_location} · <b>Investment:</b> {f.investment_range} · <b>Facility:</b> {f.facility}
                  </p>
                  <p className="text-xs text-ink-muted"><b>Experience:</b> {f.experience}</p>
                  {f.message && <p className="text-xs text-ink-muted italic">"{f.message}"</p>}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => openItem(f, 'franchise')}
                    className="px-3 py-1.5 rounded-full bg-brand-soft text-brand font-bold text-xs hover:bg-brand hover:text-white transition-colors"
                  >
                    Notes & Action
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'contacts' && (
          <div className="divide-y divide-black/5">
            {data.contacts.map((c) => (
              <div key={c.id} className="p-5 hover:bg-canvas/60 transition-colors flex items-start justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-ink">{c.name}</span>
                    {c.phone && <span className="text-xs text-ink-muted">· +91 {c.phone}</span>}
                    {c.email && <span className="text-xs text-ink-muted">· {c.email}</span>}
                    <StatusPill status={c.status} size="sm" />
                  </div>
                  <p className="text-xs text-ink-muted leading-relaxed">{c.message}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => openItem(c, 'contact')}
                    className="px-3 py-1.5 rounded-full bg-brand-soft text-brand font-bold text-xs hover:bg-brand hover:text-white transition-colors"
                  >
                    Reply
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Item Detail / Resolution Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-lg w-full p-6 shadow-floating space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-black/10">
              <h3 className="font-heading font-extrabold text-lg text-ink">
                Respond & Internal Notes
              </h3>
              <button onClick={() => setSelectedItem(null)} className="p-1 text-ink-muted">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNotes} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1">
                  Internal Administrative Notes (Private)
                </label>
                <textarea
                  value={internalNote}
                  onChange={(e) => setInternalNote(e.target.value)}
                  placeholder="Record call summary, internal instructions..."
                  rows={3}
                  className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                />
              </div>

              {itemType === 'ticket' && (
                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">
                    Resolution Note (Visible to Rider)
                  </label>
                  <textarea
                    value={resolutionNote}
                    onChange={(e) => setResolutionNote(e.target.value)}
                    placeholder="E.g. Slot booked for document verification at Uppal hub on Wednesday 11am."
                    rows={2}
                    className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  />
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                {selectedItem.phone && (
                  <a
                    href={`https://wa.me/91${selectedItem.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                      `Hello ${selectedItem.name}, this is ShopNex Hyderabad regarding your inquiry.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-whatsapp text-white font-bold text-xs flex items-center gap-1.5 shadow-2xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                )}

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2 rounded-full border border-black/10 text-xs font-bold text-ink-muted"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-brand text-white text-xs font-bold shadow-soft"
                  >
                    Save Notes & Update
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
