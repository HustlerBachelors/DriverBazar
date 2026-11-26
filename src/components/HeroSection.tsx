import React, { useState } from 'react';
import { Search, ShieldCheck, ArrowRight, UserPlus } from 'lucide-react';
import { CarType, DhakaLocation, Language } from '../types';
import { CAR_TYPES, DHAKA_LOCATIONS, HERO_IMAGE } from '../data/drivers';
import { copy } from '../i18n/translations';

interface HeroSectionProps {
  lang: Language;
  onQuickSearch: (filters: { location: string; carType: string; experience: string }) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onQuickSearch }) => {
  const t = copy[lang];
  const [location, setLocation] = useState<string>('All');
  const [carType, setCarType] = useState<string>('All');
  const [experience, setExperience] = useState<string>('All');
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch({ location, carType, experience });
    const el = document.getElementById('find-driver');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Headline, Subtext, Quick Search, Dual CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-7">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#0B5D3B] tracking-normal">
                {t.hero.cityLine}
              </p>

              <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.15] [text-wrap:balance]">
                {t.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {t.hero.subtext}
              </p>
            </div>

            {/* Interactive Quick Search Bar */}
            <form
              onSubmit={handleSubmit}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-4 gap-3"
            >
              <div>
                <label htmlFor="hero-loc" className="block text-xs font-semibold text-slate-600 mb-1">
                  {t.hero.locationLabel}
                </label>
                <select
                  id="hero-loc"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]"
                >
                  <option value="All">{t.hero.allLocations}</option>
                  {DHAKA_LOCATIONS.map((loc: DhakaLocation) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="hero-car" className="block text-xs font-semibold text-slate-600 mb-1">
                  {t.hero.carTypeLabel}
                </label>
                <select
                  id="hero-car"
                  value={carType}
                  onChange={(e) => setCarType(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]"
                >
                  <option value="All">{t.hero.allCars}</option>
                  {CAR_TYPES.map((c: CarType) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="hero-exp" className="block text-xs font-semibold text-slate-600 mb-1">
                  {t.hero.expLabel}
                </label>
                <select
                  id="hero-exp"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]"
                >
                  <option value="All">{t.hero.allExp}</option>
                  <option value="1-3">1–3 {lang === 'bn' ? 'বছর' : 'years'}</option>
                  <option value="3-5">3–5 {lang === 'bn' ? 'বছর' : 'years'}</option>
                  <option value="5-10">5–10 {lang === 'bn' ? 'বছর' : 'years'}</option>
                  <option value="10+">10+ {lang === 'bn' ? 'বছর' : 'years'}</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full h-11 px-4 rounded-xl bg-[#0B5D3B] hover:bg-[#08472D] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>{t.hero.searchBtn}</span>
                </button>
              </div>
            </form>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#find-driver"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B5D3B] hover:bg-[#08472D] text-white text-base font-semibold transition-colors whitespace-nowrap"
              >
                <span>{t.hero.findCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#for-drivers"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 hover:text-white text-base font-semibold transition-colors whitespace-nowrap"
              >
                <UserPlus className="w-4 h-4" />
                <span>{t.hero.joinCta}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Dhaka Photography */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="DriverBazar verified chauffeur standing by a sedan in Dhaka"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#0B5D3B] to-[#063823] text-white text-center">
                  <ShieldCheck className="w-12 h-12 text-[#F59E0B] mb-3" />
                  <p className="font-semibold text-lg">DriverBazar Dhaka</p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex items-end p-5 sm:p-6">
                <div className="text-white space-y-1">
                  <p className="text-xs font-semibold text-[#F59E0B] tracking-wide">
                    {t.tagline}
                  </p>
                  <p className="text-sm sm:text-base font-medium leading-snug">
                    {t.hero.imageCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Trust Metrics Row */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[#0B5D3B] tabular-nums">
              {t.hero.stats.driversValue}
            </span>
            <span className="text-sm font-medium text-slate-600">{t.hero.stats.driversLabel}</span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[#0B5D3B] tabular-nums">
              {t.hero.stats.ownersValue}
            </span>
            <span className="text-sm font-medium text-slate-600">{t.hero.stats.ownersLabel}</span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[#0B5D3B] tabular-nums">
              {t.hero.stats.ratingValue} ★
            </span>
            <span className="text-sm font-medium text-slate-600">{t.hero.stats.ratingLabel}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
