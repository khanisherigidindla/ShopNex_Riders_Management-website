import React from 'react';
import { Link } from 'react-router-dom';
import { LocationItem } from '../../lib/types';
import { StatusPill } from './StatusPill';
import { useTranslation } from '../../i18n/LanguageContext';
import { MapPin, Users, ArrowRight, Bell } from 'lucide-react';

interface AreaCardProps {
  location: LocationItem;
}

export const AreaCard: React.FC<AreaCardProps> = ({ location }) => {
  const { lang, t } = useTranslation();

  const areaName = lang === 'te' ? location.name_te || location.name_en : location.name_en;
  const subName = lang === 'te' ? location.name_en : location.name_te;
  const publicNote = lang === 'te' ? location.note_te || location.note_en : location.note_en;
  const isOpen = location.status === 'open';

  return (
    <div className="rounded-card bg-surface border border-black/8 hover:border-brand/40 shadow-card hover:shadow-floating transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between group hover:-translate-y-1">
      <div>
        {/* Header: Area Name & Status Pill */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-ink group-hover:text-brand transition-colors">
              {areaName}
            </h3>
            {subName && (
              <span className="text-xs text-ink-muted font-medium block">
                {subName}
              </span>
            )}
          </div>
          <StatusPill status={location.status} />
        </div>

        {/* Location & Capacity Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4 text-xs font-semibold text-ink-muted">
          <span className="flex items-center gap-1 bg-black/5 px-2.5 py-1 rounded-full">
            <MapPin className="w-3.5 h-3.5 text-brand" />
            <span>{location.city}</span>
          </span>

          <span className="flex items-center gap-1 bg-brand-soft/80 text-brand px-2.5 py-1 rounded-full">
            <Users className="w-3.5 h-3.5" />
            <span>
              {location.capacity} {t.vacancies}
            </span>
          </span>
        </div>

        {/* Public Note */}
        {publicNote && (
          <p className="text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-2 mb-6">
            {publicNote}
          </p>
        )}
      </div>

      {/* Action CTA */}
      <div className="pt-4 border-t border-black/5">
        {isOpen ? (
          <Link
            to={`/jobs/${location.id}`}
            className="w-full py-2.5 px-4 rounded-pill bg-brand hover:bg-brand-hover text-white font-semibold text-sm shadow-soft flex items-center justify-center gap-2 group-hover:bg-accent group-hover:shadow-glow transition-all active:scale-95"
          >
            <span>{t.viewApplyBtn}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        ) : (
          <Link
            to={`/jobs/${location.id}`}
            className="w-full py-2.5 px-4 rounded-pill bg-black/5 hover:bg-black/10 text-ink-muted hover:text-ink font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Bell className="w-4 h-4 text-accent" />
            <span>Notify Me When Open</span>
          </Link>
        )}
      </div>
    </div>
  );
};
