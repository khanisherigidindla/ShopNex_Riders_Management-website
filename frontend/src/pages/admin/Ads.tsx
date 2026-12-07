import React, { useState, useEffect } from 'react';
import { mockStore } from '../../lib/mockStore';
import { AdItem } from '../../lib/types';
import {
  Sparkles,
  PlusCircle,
  ExternalLink,
  Edit,
  Trash2,
  TrendingUp,
  MousePointer,
  Eye,
  X,
} from 'lucide-react';

export const Ads: React.FC = () => {
  const [ads, setAds] = useState<AdItem[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingAd, setEditingAd] = useState<AdItem | null>(null);

  // Form state
  const [titleEn, setTitleEn] = useState('');
  const [titleTe, setTitleTe] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [partner, setPartner] = useState('Amazon');
  const [selectedSlots, setSelectedSlots] = useState<('top_banner' | 'jobs_feed' | 'mobile_sheet')[]>(['top_banner']);
  const [priority, setPriority] = useState(5);
  const [isActive, setIsActive] = useState(true);

  const loadAds = () => {
    setAds(mockStore.getAllAds());
  };

  useEffect(() => {
    loadAds();
  }, []);

  const openAddModal = () => {
    setEditingAd(null);
    setTitleEn('');
    setTitleTe('');
    setLinkUrl('https://flex.amazon.in');
    setPartner('Amazon');
    setSelectedSlots(['top_banner']);
    setPriority(5);
    setIsActive(true);
    setShowModal(true);
  };

  const openEditModal = (ad: AdItem) => {
    setEditingAd(ad);
    setTitleEn(ad.title_en);
    setTitleTe(ad.title_te);
    setLinkUrl(ad.link_url);
    setPartner(ad.partner);
    setSelectedSlots(ad.slots);
    setPriority(ad.priority);
    setIsActive(ad.is_active);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleEn.trim() || !linkUrl.trim()) return;

    if (editingAd) {
      mockStore.updateAd(editingAd.id, {
        title_en: titleEn.trim(),
        title_te: titleTe.trim() || titleEn.trim(),
        link_url: linkUrl.trim(),
        partner,
        slots: selectedSlots,
        priority,
        is_active: isActive,
      });
    } else {
      mockStore.addAd({
        title_en: titleEn.trim(),
        title_te: titleTe.trim() || titleEn.trim(),
        link_url: linkUrl.trim(),
        partner,
        slots: selectedSlots,
        priority,
        is_active: isActive,
      });
    }

    setShowModal(false);
    loadAds();
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this promotional advertisement?')) {
      mockStore.deleteAd(id);
      loadAds();
    }
  };

  const toggleSlot = (slot: 'top_banner' | 'jobs_feed' | 'mobile_sheet') => {
    setSelectedSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
            Ads & Revenue Promotions
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted">
            Manage partner banners (Amazon, Meesho, etc.), configure slot placement, and monitor CTR analytics.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-5 py-2.5 rounded-pill bg-brand hover:bg-brand-hover text-white text-xs font-bold shadow-soft flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>New Promo Banner</span>
        </button>
      </div>

      {/* Ads List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ads.map((ad) => {
          const ctr = ad.impressions > 0 ? ((ad.clicks / ad.impressions) * 100).toFixed(1) : '0.0';
          return (
            <div
              key={ad.id}
              className={`rounded-card bg-surface p-6 border border-black/8 shadow-card flex flex-col justify-between space-y-4 ${
                !ad.is_active ? 'opacity-60 bg-black/2' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-accent/15 text-accent">
                    {ad.partner}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      ad.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {ad.is_active ? 'Active' : 'Paused'}
                  </span>
                </div>

                <h3 className="font-heading font-extrabold text-lg text-ink mb-1">
                  {ad.title_en}
                </h3>
                <span className="text-xs text-brand font-telugu block mb-3">
                  {ad.title_te}
                </span>

                <div className="flex flex-wrap gap-1 mb-4">
                  {ad.slots.map((s) => (
                    <span key={s} className="bg-canvas text-[10px] font-mono px-2 py-0.5 rounded border border-black/5 text-ink-muted">
                      {s}
                    </span>
                  ))}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-canvas border border-black/5 text-center text-xs">
                  <div>
                    <span className="text-[10px] text-ink-muted block">Views</span>
                    <span className="font-bold text-ink">{ad.impressions}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-ink-muted block">Clicks</span>
                    <span className="font-bold text-ink">{ad.clicks}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-ink-muted block">CTR</span>
                    <span className="font-bold text-emerald-600">{ctr}%</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-black/5 flex items-center justify-between text-xs font-semibold">
                <a
                  href={ad.link_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:underline flex items-center gap-1 text-[11px]"
                >
                  <span>Test Link</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEditModal(ad)}
                    className="p-1.5 rounded-lg text-ink hover:bg-brand-soft hover:text-brand transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(ad.id)}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-lg w-full p-6 shadow-floating space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-black/10">
              <h3 className="font-heading font-extrabold text-lg text-ink">
                {editingAd ? 'Edit Promo Banner' : 'Create New Promo Banner'}
              </h3>
              <button onClick={() => setShowModal(false)} className="p-1 text-ink-muted">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1">
                  Banner Headline (English) *
                </label>
                <input
                  type="text"
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder="E.g. Amazon Flex — Extra Delivery Earn Potential"
                  className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1">
                  Banner Headline (Telugu)
                </label>
                <input
                  type="text"
                  value={titleTe}
                  onChange={(e) => setTitleTe(e.target.value)}
                  placeholder="ఉదా: అమెజాన్ ఫ్లెక్స్ — అదనపు డెలివరీ సంపాదన అవకాశం"
                  className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium font-telugu"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">Partner</label>
                  <select
                    value={partner}
                    onChange={(e) => setPartner(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium bg-white"
                  >
                    <option value="Amazon">Amazon</option>
                    <option value="Meesho">Meesho</option>
                    <option value="Flipkart">Flipkart</option>
                    <option value="EarnKaro">EarnKaro</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">Priority</label>
                  <input
                    type="number"
                    value={priority}
                    onChange={(e) => setPriority(parseInt(e.target.value, 10) || 5)}
                    className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1">
                  Affiliate Link URL *
                </label>
                <input
                  type="url"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://affiliate.example.com/ref"
                  className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  required
                />
              </div>

              {/* Slot checkboxes */}
              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1.5">
                  Display Slots
                </label>
                <div className="flex flex-wrap gap-2 text-xs">
                  {(['top_banner', 'jobs_feed', 'mobile_sheet'] as const).map((slot) => {
                    const active = selectedSlots.includes(slot);
                    return (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => toggleSlot(slot)}
                        className={`px-3 py-1.5 rounded-lg border font-semibold transition-colors ${
                          active
                            ? 'bg-brand text-white border-brand'
                            : 'bg-canvas text-ink-muted border-black/10'
                        }`}
                      >
                        {slot === 'top_banner' && 'Top Header Banner'}
                        {slot === 'jobs_feed' && 'In-Feed Between Jobs'}
                        {slot === 'mobile_sheet' && 'Mobile Bottom Sheet'}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="activeToggle"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="rounded text-brand"
                />
                <label htmlFor="activeToggle" className="text-xs font-semibold text-ink cursor-pointer">
                  Activate this promo banner immediately
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-full border border-black/10 text-xs font-bold text-ink-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-brand text-white text-xs font-bold shadow-soft"
                >
                  Save Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
