import React, { useState, useEffect } from 'react';
import { X, ExternalLink, Sparkles } from 'lucide-react';
import { AdItem } from '../../lib/types';
import { api } from '../../lib/api';
import { useTranslation } from '../../i18n/LanguageContext';

interface AdSlotProps {
  slot: 'top_banner' | 'jobs_feed' | 'mobile_sheet';
  pagePath?: string;
  className?: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({ slot, pagePath = '/', className = '' }) => {
  const { lang, t } = useTranslation();
  const [ad, setAd] = useState<AdItem | null>(null);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    let isMounted = true;
    api.getAds(pagePath).then((ads) => {
      if (!isMounted) return;
      // Filter for this slot
      const matching = ads.filter((a) => a.slots.includes(slot) && a.is_active);
      if (matching.length === 0) return;

      // Pick highest priority
      matching.sort((a, b) => b.priority - a.priority);
      const chosen = matching[0];

      // Check 24-hr dismissal in localStorage
      try {
        const dismissedAt = localStorage.getItem(`shopnex_ad_dismissed_${chosen.id}`);
        if (dismissedAt) {
          const diffHours = (Date.now() - parseInt(dismissedAt, 10)) / (1000 * 60 * 60);
          if (diffHours < 24) {
            setIsDismissed(true);
            return;
          }
        }
      } catch (e) {
        // ignore
      }

      setAd(chosen);
      api.recordAdImpression(chosen.id);
    });

    return () => {
      isMounted = false;
    };
  }, [slot, pagePath]);

  if (!ad || isDismissed) {
    return null;
  }

  const handleClose = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDismissed(true);
    try {
      localStorage.setItem(`shopnex_ad_dismissed_${ad.id}`, Date.now().toString());
    } catch (e) {
      // ignore
    }
  };

  const handleClick = () => {
    api.recordAdClick(ad.id);
  };

  const adTitle = lang === 'te' ? ad.title_te : ad.title_en;

  // 1. Top Banner Variant
  if (slot === 'top_banner') {
    return (
      <div className={`w-full bg-gradient-to-r from-brand-soft to-accent/15 border-b border-black/5 px-4 py-2.5 relative transition-all ${className}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="px-1.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-black/10 text-ink-muted">
              {t.adLabel}
            </span>
            <span className="text-ink font-semibold truncate">{adTitle}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={ad.link_url}
              target="_blank"
              rel="sponsored noopener noreferrer"
              onClick={handleClick}
              className="text-xs font-bold text-brand hover:text-brand-hover flex items-center gap-1 underline underline-offset-2"
            >
              <span>Explore Partner Offer</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={handleClose}
              className="p-1 rounded-full text-ink-muted hover:text-ink hover:bg-black/10 transition-colors"
              aria-label="Close advertisement"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. Jobs Feed Variant (Card between jobs)
  if (slot === 'jobs_feed') {
    return (
      <div className={`my-6 rounded-card bg-gradient-to-br from-brand/5 via-accent/5 to-white border-2 border-dashed border-brand/20 p-5 sm:p-6 shadow-soft relative overflow-hidden ${className}`}>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-[11px] uppercase tracking-wider font-bold bg-accent/15 text-accent px-2 py-0.5 rounded-full">
              Partner Offer · {t.adLabel}
            </span>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-full text-ink-muted hover:text-ink hover:bg-black/5 transition-colors"
            title="Dismiss ad"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <h4 className="font-heading font-bold text-lg text-ink">{adTitle}</h4>
            <p className="text-xs sm:text-sm text-ink-muted">
              Official partner opportunity curated for Hyderabad delivery riders.
            </p>
          </div>

          <a
            href={ad.link_url}
            target="_blank"
            rel="sponsored noopener noreferrer"
            onClick={handleClick}
            className="px-5 py-2.5 rounded-pill bg-brand hover:bg-brand-hover text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 shrink-0 shadow-soft hover:shadow-floating transition-all active:scale-95"
          >
            <span>Learn More ({ad.partner})</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  }

  // 3. Mobile Sheet Variant
  return (
    <div className={`md:hidden fixed bottom-16 left-3 right-3 z-30 p-4 rounded-2xl bg-white border border-brand/20 shadow-floating animate-in slide-in-from-bottom-5 duration-300 ${className}`}>
      <div className="flex items-start justify-between gap-3 mb-2">
        <span className="text-[10px] uppercase font-bold tracking-wider bg-brand-soft text-brand px-2 py-0.5 rounded-full">
          {t.adLabel} · {ad.partner}
        </span>
        <button
          onClick={handleClose}
          className="p-1 rounded-full text-ink-muted hover:text-ink"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="font-heading font-bold text-sm text-ink mb-3">{adTitle}</p>

      <a
        href={ad.link_url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        onClick={handleClick}
        className="block text-center w-full py-2 rounded-pill bg-brand text-white font-semibold text-xs shadow-soft"
      >
        View Offer
      </a>
    </div>
  );
};
