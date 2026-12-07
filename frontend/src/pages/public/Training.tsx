import React from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import {
  ShieldCheck,
  HardHat,
  Compass,
  Package,
  MessageCircle,
  Award,
  Smartphone,
  AlertTriangle,
  PhoneCall,
} from 'lucide-react';

export const Training: React.FC = () => {
  const { t } = useTranslation();

  const cards = [
    {
      title: '1. Road Safety & Defensive Riding',
      desc: 'Maintain safe braking distance, avoid sudden lane changes, and exercise caution at Hyderabad junctions.',
      icon: Compass,
      color: 'bg-brand text-white',
    },
    {
      title: '2. Helmet & Protective Gear',
      desc: 'Always wear a standard ISI-certified helmet with chin strap securely fastened. Wear closed footwear and high-visibility attire.',
      icon: HardHat,
      color: 'bg-accent text-white',
    },
    {
      title: '3. Traffic Rules Compliance',
      desc: 'Strictly obey traffic signals, one-way signage, and speed limits. Never ride on pedestrian walkways.',
      icon: ShieldCheck,
      color: 'bg-indigo-600 text-white',
    },
    {
      title: '4. Parcel & Food Handling',
      desc: 'Secure bags properly on your vehicle. Keep hot food and cold items separated, and handle delicate parcels with care.',
      icon: Package,
      color: 'bg-emerald-600 text-white',
    },
    {
      title: '5. Customer Communication',
      desc: 'Greet customers politely. If an address is unclear, call through the platform app with polite Telugu or English greetings.',
      icon: MessageCircle,
      color: 'bg-sky-600 text-white',
    },
    {
      title: '6. Professional Conduct & Ethics',
      desc: 'Maintain cleanliness, respect customer premises, and never ask for personal favors or unauthorized tips.',
      icon: Award,
      color: 'bg-purple-600 text-white',
    },
    {
      title: '7. Delivery App & Battery Care',
      desc: 'Keep mobile power banks charged. Verify order OTPs accurately before handing over packages.',
      icon: Smartphone,
      color: 'bg-amber-600 text-white',
    },
    {
      title: '8. Emergency Awareness & Medical Help',
      desc: 'In case of road accident, call 108 immediately for ambulance, 100 for police, and inform your ShopNex Area Coordinator.',
      icon: AlertTriangle,
      color: 'bg-rose-600 text-white',
    },
  ];

  return (
    <div className="w-full py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand bg-brand-soft px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Rider Orientation</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
            {t.trainingTitle}
          </h1>
          <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
            {t.trainingSub}
          </p>
        </div>

        {/* Disclaimer Banner */}
        <div className="mb-10 p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm leading-relaxed flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <span>{t.trainingDisclaimer}</span>
        </div>

        {/* 8 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={i}
                className="rounded-card bg-surface p-6 border border-black/8 shadow-card hover:shadow-floating transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-2xl ${card.color} flex items-center justify-center mb-4 shadow-soft`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-ink mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Emergency Call Box */}
        <div className="rounded-card bg-gradient-to-r from-rose-900 to-ink text-white p-8 sm:p-10 shadow-floating flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-heading font-extrabold text-2xl text-white">
              {t.emergencyTitle}
            </h3>
            <p className="text-sm text-white/80 max-w-xl leading-relaxed">
              {t.emergencyDesc}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:108"
              className="px-6 py-3 rounded-pill bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-sm shadow-soft flex items-center gap-2 active:scale-95 transition-all"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call 108 (Ambulance)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
