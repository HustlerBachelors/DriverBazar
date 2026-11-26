import React, { useState } from 'react';
import {
  CheckCircle2,
  ShieldCheck,
  Award,
  PhoneCall,
  Car,
  Star,
  UserCheck,
  ChevronDown,
} from 'lucide-react';
import { Language } from '../types';
import { copy } from '../i18n/translations';
import { FAQ_ITEMS, TESTIMONIALS } from '../data/drivers';

interface PricingAndTrustSectionProps {
  lang: Language;
  isSubscribed: boolean;
  onOpenSubscription: () => void;
}

export const PricingAndTrustSection: React.FC<PricingAndTrustSectionProps> = ({
  lang,
  isSubscribed,
  onOpenSubscription,
}) => {
  const t = copy[lang];
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  const trustIcons = [ShieldCheck, Award, UserCheck, Car, Star, PhoneCall];

  return (
    <>
      {/* 9. Pricing Section */}
      <section id="pricing" className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
              {t.pricing.title}
            </h2>
            <p className="text-base text-slate-600">{t.pricing.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Single Clear 99 Taka Plan Card */}
            <div className="lg:col-span-5 bg-[#0B5D3B] text-white rounded-2xl p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-semibold text-[#F59E0B]">{t.pricing.planName}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold tabular-nums">{t.pricing.price}</span>
                  <span className="text-base text-emerald-100">{t.pricing.period}</span>
                </div>
                <p className="text-sm text-emerald-50 leading-relaxed">{t.pricing.planDesc}</p>

                <ul className="space-y-2.5 pt-3 border-t border-white/15 text-sm">
                  {t.pricing.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-2">
                {isSubscribed ? (
                  <div className="w-full py-3.5 px-5 rounded-xl bg-white/15 border border-white/25 text-center text-sm font-semibold flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" />
                    <span>{t.pricing.activeBadge}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenSubscription}
                    className="w-full py-3.5 px-5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 hover:text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    {t.pricing.subscribeCta}
                  </button>
                )}
                <p className="text-xs text-emerald-100 text-center">{t.pricing.paymentMethods}</p>
              </div>
            </div>

            {/* Transparent Pricing & Commission Table */}
            <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900">{t.pricing.tableTitle}</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-bold text-slate-500">
                        <th className="py-3 pr-4">
                          {lang === 'bn' ? 'সেবা' : 'Service'}
                        </th>
                        <th className="py-3 px-4">
                          {lang === 'bn' ? 'গাড়ির মালিক' : 'Car Owner'}
                        </th>
                        <th className="py-3 pl-4">
                          {lang === 'bn' ? 'ড্রাইভার' : 'Driver'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-sm">
                      {t.pricing.rows.map((row) => (
                        <tr key={row.item}>
                          <td className="py-3.5 pr-4 font-medium text-slate-900">{row.item}</td>
                          <td className="py-3.5 px-4 font-semibold text-[#0B5D3B] tabular-nums">
                            {row.ownerCost}
                          </td>
                          <td className="py-3.5 pl-4 text-slate-700 tabular-nums">
                            {row.driverCost}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Payment Gateway Badges */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-semibold text-slate-600">
                  {lang === 'bn' ? 'গ্রহণযোগ্য পেমেন্ট:' : 'Accepted Payment Methods:'}
                </span>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-pink-700">
                    bKash
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-orange-600">
                    Nagad
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800">
                    Visa / Mastercard
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Trust and Verification Section */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
              {t.trust.title}
            </h2>
            <p className="text-base text-slate-600">{t.trust.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.trust.pillars.map((pillar, i) => {
              const Icon = trustIcons[i] || ShieldCheck;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0B5D3B]/10 text-[#0B5D3B] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{pillar.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Testimonials Section */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
              {t.testimonials.title}
            </h2>
            <p className="text-base text-slate-600">{t.testimonials.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[#F59E0B]" aria-label={`${item.rating} stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#F59E0B]" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    “{lang === 'bn' ? item.quoteBn : item.quoteEn}”
                  </p>
                </div>
                <footer className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{item.name}</p>
                    <p className="text-slate-600">
                      {lang === 'bn' ? item.roleBn : item.roleEn}
                    </p>
                  </div>
                  <span className="font-semibold text-[#0B5D3B]">{item.area}, Dhaka</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 12. FAQ Section */}
      <section id="faq" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
              {t.faq.title}
            </h2>
            <p className="text-base text-slate-600">{t.faq.subtitle}</p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-900">
                      {lang === 'bn' ? faq.qBn : faq.qEn}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0B5D3B]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {lang === 'bn' ? faq.aBn : faq.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
