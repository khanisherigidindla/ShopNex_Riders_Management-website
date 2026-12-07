import React from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { Sparkles, Eye, Compass, CheckCircle2, XCircle, HeartHandshake } from 'lucide-react';

export const About: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand bg-brand-soft px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>Hyderabad Workforce Network</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
            {t.aboutTitle}
          </h1>
          <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
            Building a trusted, honest, and accessible gateway to last-mile delivery opportunities across Telangana and Andhra Pradesh.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand text-white flex items-center justify-center font-bold">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-2xl text-ink">
              {t.aboutVision}
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              {t.aboutVisionText}
            </p>
          </div>

          <div className="p-8 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-accent text-white flex items-center justify-center font-bold">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-2xl text-ink">
              {t.aboutMission}
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              {t.aboutMissionText}
            </p>
          </div>
        </div>

        {/* Commitments */}
        <div className="p-8 sm:p-10 rounded-card bg-gradient-to-br from-brand-soft/70 to-accent/10 border border-brand/20 space-y-6">
          <div className="flex items-center gap-2 text-brand">
            <HeartHandshake className="w-6 h-6" />
            <h3 className="font-heading font-extrabold text-2xl text-ink">
              Our Core Commitments
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-ink">100% Transparency</h4>
              <p className="text-xs text-ink-muted leading-relaxed">
                Clear details on vehicle requirements, documents needed, and exact recruitment status.
              </p>
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-ink">Responsible Recruitment</h4>
              <p className="text-xs text-ink-muted leading-relaxed">
                We recruit only for real, active platform openings to protect candidates from wasted visits.
              </p>
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-ink">Local Support</h4>
              <p className="text-xs text-ink-muted leading-relaxed">
                Area Coordinators living in your neighborhood ready to assist in Telugu and English.
              </p>
            </div>
          </div>
        </div>

        {/* What ShopNex Does vs Does Not Do */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* ShopNex Does */}
          <div className="p-8 rounded-card bg-surface border border-emerald-200/80 shadow-card space-y-4">
            <h3 className="font-heading font-bold text-xl text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{t.whatWeDo}</span>
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-ink-muted">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span>{t.do1}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span>{t.do2}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span>{t.do3}</span>
              </li>
            </ul>
          </div>

          {/* ShopNex Does Not */}
          <div className="p-8 rounded-card bg-surface border border-rose-200/80 shadow-card space-y-4">
            <h3 className="font-heading font-bold text-xl text-rose-800 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-rose-600" />
              <span>{t.whatWeDoNot}</span>
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-ink-muted">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                <span>{t.dont1}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                <span>{t.dont2}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                <span>{t.dont3}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
