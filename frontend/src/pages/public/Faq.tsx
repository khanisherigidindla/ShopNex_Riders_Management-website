import React, { useState } from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';

export const Faq: React.FC = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Is there any fee to apply for a delivery job with ShopNex?',
      a: 'No. Applying through ShopNex is 100% free of cost. ShopNex never charges any registration fees, interview fees, or training charges. If anyone asks you for money in the name of ShopNex, please report it immediately to our support helpline.',
    },
    {
      q: 'What do I need to apply for a delivery role?',
      a: 'To apply, you need to be 18 years of age or older, possess a working smartphone (Android or iOS), and have a vehicle (bike, scooter, or bicycle) along with a valid driving licence if using a motorized vehicle.',
    },
    {
      q: 'What happens after I submit my application?',
      a: 'Once submitted, you receive an application reference number (e.g. SN-482913). Our Hyderabad operations team or local Area Coordinator will contact you via phone or WhatsApp to verify your details and guide you to the platform hub for fast-track onboarding.',
    },
    {
      q: 'Does ShopNex guarantee a job or fixed daily income?',
      a: 'ShopNex connects candidates with verified openings on major last-mile delivery platforms. We do not promise fixed daily wages or guaranteed activation, as earnings depend on platform demand, order volume, and your active delivery hours.',
    },
    {
      q: 'What is the role of an Area Coordinator?',
      a: 'An Area Coordinator is a local community lead who identifies delivery workforce requirements in their zone, guides job seekers through application steps, and coordinates with the ShopNex team for hub visits.',
    },
    {
      q: 'What is the role of a Recruitment Associate?',
      a: 'A Recruitment Associate shares their unique ShopNex referral link and QR code among friends, family, and local groups to recommend delivery job opportunities, tracking referred candidates through their Associate ID.',
    },
    {
      q: 'How do franchise opportunities work?',
      a: 'Entrepreneurs with commercial office space in Hyderabad or regional towns can apply to operate an authorized ShopNex onboarding hub to support area-level recruitment and rider assistance.',
    },
    {
      q: 'What should I do if my platform delivery app is not working?',
      a: 'For technical app issues, payouts, or order dispute queries after activation, you should reach out to the dedicated support channel inside your respective delivery partner app. You can also consult your ShopNex Area Coordinator for general advice.',
    },
    {
      q: 'In which areas of Hyderabad is ShopNex recruiting?',
      a: 'ShopNex actively recruits across major zones including Uppal, Vidyanagar, LB Nagar, Kukatpally, Gachibowli, Secunderabad, and expanding hubs. Check the Delivery Jobs page for real-time status.',
    },
    {
      q: 'Does ShopNex ever ask for bank details or OTPs?',
      a: 'Never. ShopNex will never ask for your bank password, UPI PIN, or confidential account credentials. We only send an OTP when you log into your rider portal on our official site—never share this OTP with anyone, including ShopNex representatives.',
    },
  ];

  return (
    <div className="w-full py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand bg-brand-soft px-3 py-1 rounded-full">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Questions & Answers</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
            {t.navFaq}
          </h1>
          <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
            Everything you need to know about applying, onboarding, associate coordination, and security.
          </p>
        </div>

        {/* 10 Accordion Items */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-surface border border-black/8 shadow-soft overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-heading font-bold text-base sm:text-lg text-ink hover:text-brand transition-colors"
                >
                  <span>{faq.q}</span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                      isOpen ? 'bg-brand text-white rotate-180' : 'bg-black/5 text-ink-muted'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-ink-muted leading-relaxed border-t border-black/5 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
