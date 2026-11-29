import React, { useState } from 'react';
import { Search, CreditCard, Car, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { copy } from '../i18n/translations';
import { TEST_DRIVE_IMAGE } from '../data/drivers';

interface HowItWorksSectionProps {
  lang: Language;
  onOpenSubscription: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ lang, onOpenSubscription }) => {
  const t = copy[lang];
  const [imgError, setImgError] = useState(false);

  const icons = [Search, CreditCard, Car, CheckCircle2];

  return (
    <section id="how-it-works" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            {t.howItWorks.title}
          </h2>
          <p className="text-base text-slate-600">{t.howItWorks.subtitle}</p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.howItWorks.steps.map((step, idx) => {
            const Icon = icons[idx] || CheckCircle2;
            return (
              <div
                key={step.num}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-[#0B5D3B] tabular-nums">{step.num}</span>
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-[#0B5D3B]">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Walkthrough of Real Hiring Journey */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 min-h-[260px] bg-slate-100">
            {!imgError ? (
              <img
                src={TEST_DRIVE_IMAGE}
                alt="Car owner evaluating a verified driver during a Dhaka drive"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#0B5D3B] text-white p-8">
                <Car className="w-12 h-12 text-[#F59E0B]" />
              </div>
            )}
          </div>
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-5">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {t.howItWorks.walkthroughTitle}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.howItWorks.walkthroughDesc}
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {t.howItWorks.walkthroughPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0B5D3B] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#find-driver"
                className="px-5 py-2.5 rounded-xl bg-[#0B5D3B] hover:bg-[#08472D] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                {t.hero.findCta}
              </a>
              <button
                type="button"
                onClick={onOpenSubscription}
                className="px-5 py-2.5 rounded-xl border border-slate-300 hover:border-[#0B5D3B] text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.pricing.subscribeCta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
