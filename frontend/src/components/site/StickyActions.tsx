import React from 'react';
import { Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl, PHONE_NUMBER } from '../../lib/whatsapp';
import { useTranslation } from '../../i18n/LanguageContext';

interface StickyActionsProps {
  areaName: string;
  onApplyClick: () => void;
  isOpen: boolean;
}

export const StickyActions: React.FC<StickyActionsProps> = ({ areaName, onApplyClick, isOpen }) => {
  const { lang, t } = useTranslation();
  const waUrl = getWhatsAppUrl({ context: 'area', lang, area: areaName });

  return (
    <div className="md:hidden fixed bottom-14 left-0 right-0 z-30 p-3 bg-white/95 backdrop-blur-md border-t border-black/10 shadow-floating">
      <div className="flex items-center gap-2 max-w-lg mx-auto">
        {isOpen ? (
          <button
            onClick={onApplyClick}
            className="flex-1 py-3 px-4 rounded-pill bg-accent hover:bg-accent-hover text-white font-bold text-sm shadow-soft flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <span>{t.navApplyNow}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={onApplyClick}
            className="flex-1 py-3 px-4 rounded-pill bg-ink-muted text-white font-bold text-sm shadow-soft flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <span>Notify Me When Open</span>
          </button>
        )}

        <a
          href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
          className="p-3 rounded-pill bg-brand-soft text-brand hover:bg-brand hover:text-white transition-colors active:scale-95"
          title="Call ShopNex"
        >
          <Phone className="w-5 h-5" />
        </a>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-pill bg-whatsapp/15 text-whatsapp hover:bg-whatsapp hover:text-white transition-colors active:scale-95"
          title="WhatsApp ShopNex"
        >
          <MessageSquare className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
};
