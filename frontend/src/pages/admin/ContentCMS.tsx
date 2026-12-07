import React, { useState } from 'react';
import { mockStore } from '../../lib/mockStore';
import { FileEdit, Check, Globe, Sparkles } from 'lucide-react';

export const ContentCMS: React.FC = () => {
  const settings = mockStore.getSettings();

  const [announcementEn, setAnnouncementEn] = useState(settings.announcement_en);
  const [announcementTe, setAnnouncementTe] = useState(settings.announcement_te);
  const [saved, setSaved] = useState(false);

  const [heroHeadingEn, setHeroHeadingEn] = useState('Connecting People. Powering Deliveries. Creating Opportunities.');
  const [heroHeadingTe, setHeroHeadingTe] = useState('ప్రజలను కలుపుతూ. డెలివరీలకు బలాన్నిస్తూ. అవకాశాలను సృష్టిస్తూ.');

  const [why1En, setWhy1En] = useState('Our admin team verifies and confirms real last-mile openings so you never waste time.');
  const [why1Te, setWhy1Te] = useState('మా అడ్మిన్ టీమ్ తనిఖీ చేసి నిర్ధారిస్తుంది, కాబట్టి మీ సమయం వృధా కాదు.');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    mockStore.updateSettings({
      announcement_en: announcementEn,
      announcement_te: announcementTe,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
            Bilingual Content Management (CMS)
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted">
            Edit public page copy, announcement headlines, and key regional phrasing in English and Telugu side-by-side.
          </p>
        </div>

        {saved && (
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full flex items-center gap-1 border border-emerald-200">
            <Check className="w-3.5 h-3.5" />
            <span>Content Saved & Published</span>
          </span>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Top Announcement Bar */}
        <div className="p-6 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
          <h3 className="font-heading font-extrabold text-lg text-ink flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <span>Top Announcement Ribbon</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">English</label>
              <input
                type="text"
                value={announcementEn}
                onChange={(e) => setAnnouncementEn(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">Telugu</label>
              <input
                type="text"
                value={announcementTe}
                onChange={(e) => setAnnouncementTe(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium font-telugu"
              />
            </div>
          </div>
        </div>

        {/* Hero Section Headlines */}
        <div className="p-6 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
          <h3 className="font-heading font-extrabold text-lg text-ink flex items-center gap-2">
            <Globe className="w-5 h-5 text-brand" />
            <span>Homepage Hero Headline</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">English Headline</label>
              <input
                type="text"
                value={heroHeadingEn}
                onChange={(e) => setHeroHeadingEn(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">Telugu Headline</label>
              <input
                type="text"
                value={heroHeadingTe}
                onChange={(e) => setHeroHeadingTe(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium font-telugu"
              />
            </div>
          </div>
        </div>

        {/* Value Proposition (Telugu Fix Proof) */}
        <div className="p-6 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
          <h3 className="font-heading font-extrabold text-lg text-ink">
            Why Riders Choose ShopNex (Verified Phrasing)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">English Description</label>
              <textarea
                value={why1En}
                onChange={(e) => setWhy1En(e.target.value)}
                rows={2}
                className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">Telugu Description (Corrected Grammar)</label>
              <textarea
                value={why1Te}
                onChange={(e) => setWhy1Te(e.target.value)}
                rows={2}
                className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium font-telugu"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-8 py-3 rounded-pill bg-brand hover:bg-brand-hover text-white font-extrabold text-sm shadow-soft transition-all active:scale-95"
          >
            Save All Content Changes
          </button>
        </div>
      </form>
    </div>
  );
};
