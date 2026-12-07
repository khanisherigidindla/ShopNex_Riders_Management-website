import React from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { FileText, ShieldAlert } from 'lucide-react';

export const Terms: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand bg-brand-soft px-3 py-1 rounded-full">
            <FileText className="w-3.5 h-3.5" />
            <span>Legal Agreement</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-ink">
            {t.navTerms}
          </h1>
          <p className="text-xs text-ink-muted">Effective Date: January 2026</p>
        </div>

        <div className="rounded-card bg-surface p-8 sm:p-10 shadow-card border border-black/8 space-y-8 text-sm text-ink-muted leading-relaxed">
          <section className="space-y-2">
            <h3 className="font-heading font-bold text-lg text-ink">
              1. About These Terms
            </h3>
            <p>
              By accessing the ShopNex website or submitting an application for delivery roles or associate roles, you agree to these Terms & Conditions. If you do not agree with any part, please refrain from using our services.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-heading font-bold text-lg text-ink">
              2. Applications & Representation
            </h3>
            <p>
              ShopNex operates exclusively as a workforce coordination and recruitment intermediary in Hyderabad, connecting candidates with independent last-mile delivery platforms. Submitting an application through ShopNex does not constitute an offer of direct employment with ShopNex.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-heading font-bold text-lg text-ink">
              3. Strictly No Fees
            </h3>
            <p>
              ShopNex does not charge candidates any application fees, deposit fees, onboarding charges, or registration commissions. Our services for riders are completely free.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-heading font-bold text-lg text-ink">
              4. Independent Associates
            </h3>
            <p>
              Area Coordinators and Recruitment Associates act as independent community leads and are not direct employees or commercial representatives of ShopNex. Associates are prohibited from collecting any money from candidates.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-heading font-bold text-lg text-ink">
              5. Third-Party Platforms & Brand Ownership
            </h3>
            <p>
              All delivery platform brand names (e.g., Swiggy, Zomato, Rapido, Amazon, Meesho, Flipkart, Zepto, Blinkit) are the exclusive intellectual property of their respective owners. ShopNex is an independent workforce recruitment agency and is not affiliated with or endorsed by these third-party brands.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
