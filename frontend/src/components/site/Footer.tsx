import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { Phone, MessageSquare, Mail, MapPin, ShieldCheck, Heart } from 'lucide-react';
import { PHONE_NUMBER, EMAIL_ADDRESS, getWhatsAppUrl } from '../../lib/whatsapp';

export const Footer: React.FC = () => {
  const { lang, t } = useTranslation();
  const waUrl = getWhatsAppUrl({ context: 'general', lang });

  return (
    <footer className="bg-ink text-white/80 pt-16 pb-24 md:pb-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand to-accent flex items-center justify-center text-white font-heading font-extrabold text-xl shadow-soft">
                S
              </div>
              <span className="font-heading font-extrabold text-2xl text-white">
                Shop<span className="text-accent">Nex</span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              {t.footerBlurb}
            </p>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 max-w-md">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed text-white/90 font-medium">
                  {t.footerTrustNote}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-base mb-4">
              {t.footerQuickLinks}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/jobs" className="hover:text-accent transition-colors">
                  {t.navJobs}
                </Link>
              </li>
              <li>
                <Link to="/associate" className="hover:text-accent transition-colors">
                  {t.navAssociate}
                </Link>
              </li>
              <li>
                <Link to="/franchise" className="hover:text-accent transition-colors">
                  {t.navFranchise}
                </Link>
              </li>
              <li>
                <Link to="/track" className="hover:text-accent transition-colors">
                  {t.navTrack}
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-accent transition-colors">
                  {t.navSupport}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-base mb-4">
              {t.footerCompany}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-accent transition-colors">
                  {t.navAbout}
                </Link>
              </li>
              <li>
                <Link to="/training" className="hover:text-accent transition-colors">
                  {t.navTraining}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent transition-colors">
                  {t.navContact}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-accent transition-colors">
                  {t.navFaq}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-accent transition-colors">
                  {t.navPrivacy}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-accent transition-colors">
                  {t.navTerms}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-heading font-semibold text-base mb-4">
              {t.footerContact}
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-hover shrink-0" />
                <span>{PHONE_NUMBER}</span>
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-whatsapp hover:underline"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>WhatsApp: {PHONE_NUMBER}</span>
              </a>

              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span>{EMAIL_ADDRESS}</span>
              </a>

              <div className="flex items-start gap-2.5 text-white/60 pt-1">
                <MapPin className="w-4 h-4 text-white/40 shrink-0 mt-0.5" />
                <span>Hyderabad, Telangana, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© 2026 ShopNex · Hyderabad. {t.footerRights}</p>
          <p className="flex items-center gap-1.5">
            <span>Built with care for delivery professionals</span>
            <Heart className="w-3.5 h-3.5 text-accent fill-accent" />
          </p>
        </div>
      </div>
    </footer>
  );
};
