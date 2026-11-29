import React, { useMemo } from 'react';
import { Search, Heart, ShieldCheck, Lock, Unlock, Star, MapPin, RotateCcw } from 'lucide-react';
import { Driver, Language } from '../types';
import { CAR_TYPES, DHAKA_LOCATIONS } from '../data/drivers';
import { copy } from '../i18n/translations';

export interface DriverFilters {
  search: string;
  location: string;
  carType: string;
  experience: string;
  maxSalary: number;
  minRating: string;
  availability: string;
  savedOnly: boolean;
}

interface DriverDirectoryProps {
  lang: Language;
  drivers: Driver[];
  filters: DriverFilters;
  setFilters: React.Dispatch<React.SetStateAction<DriverFilters>>;
  savedDriverIds: string[];
  isSubscribed: boolean;
  onToggleSave: (driverId: string) => void;
  onSelectDriver: (driver: Driver) => void;
  onOpenSubscription: () => void;
}

export const DriverDirectory: React.FC<DriverDirectoryProps> = ({
  lang,
  drivers,
  filters,
  setFilters,
  savedDriverIds,
  isSubscribed,
  onToggleSave,
  onSelectDriver,
  onOpenSubscription,
}) => {
  const t = copy[lang];

  const filteredDrivers = useMemo(() => {
    return drivers.filter((drv) => {
      if (filters.savedOnly && !savedDriverIds.includes(drv.id)) return false;

      if (filters.search.trim()) {
        const q = filters.search.toLowerCase();
        const hay = `${drv.name} ${drv.location} ${drv.previousWorkplaceEn} ${drv.previousWorkplaceBn} ${drv.carTypes.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (filters.location !== 'All') {
        if (drv.location !== filters.location && !drv.areasServed.includes(filters.location as Driver['location'])) {
          return false;
        }
      }

      if (filters.carType !== 'All') {
        if (!drv.carTypes.includes(filters.carType as Driver['carTypes'][number])) return false;
      }

      if (filters.experience !== 'All') {
        const exp = drv.experienceYears;
        if (filters.experience === '1-3' && (exp < 1 || exp > 3)) return false;
        if (filters.experience === '3-5' && (exp < 3 || exp > 5)) return false;
        if (filters.experience === '5-10' && (exp < 5 || exp > 10)) return false;
        if (filters.experience === '10+' && exp < 10) return false;
      }

      if (drv.salaryExpectation > filters.maxSalary) return false;

      if (filters.minRating !== 'All') {
        if (drv.rating < Number(filters.minRating)) return false;
      }

      if (filters.availability !== 'All') {
        if (drv.availability !== filters.availability) return false;
      }

      return true;
    });
  }, [drivers, filters, savedDriverIds]);

  const resetFilters = () => {
    setFilters({
      search: '',
      location: 'All',
      carType: 'All',
      experience: 'All',
      maxSalary: 28000,
      minRating: 'All',
      availability: 'All',
      savedOnly: false,
    });
  };

  return (
    <section id="find-driver" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
              {t.directory.title}
            </h2>
            <p className="text-base text-slate-600">{t.directory.subtitle}</p>
          </div>
          {!isSubscribed && (
            <button
              type="button"
              onClick={onOpenSubscription}
              className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 hover:text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Unlock className="w-4 h-4" />
              <span>{t.directory.unlockCta}</span>
            </button>
          )}
        </div>

        {/* Filter Panel */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
                placeholder={t.directory.searchPlaceholder}
                className="w-full h-11 pl-10 pr-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]"
              />
            </div>

            <div className="md:col-span-2">
              <select
                aria-label={t.directory.locationFilter}
                value={filters.location}
                onChange={(e) => setFilters((prev) => ({ ...prev, location: e.target.value }))}
                className="w-full h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]"
              >
                <option value="All">{t.directory.locationFilter}: {lang === 'bn' ? 'সব' : 'All'}</option>
                {DHAKA_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label={t.directory.carFilter}
                value={filters.carType}
                onChange={(e) => setFilters((prev) => ({ ...prev, carType: e.target.value }))}
                className="w-full h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]"
              >
                <option value="All">{t.directory.carFilter}: {lang === 'bn' ? 'সব' : 'All'}</option>
                {CAR_TYPES.map((car) => (
                  <option key={car} value={car}>
                    {car}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label={t.directory.expFilter}
                value={filters.experience}
                onChange={(e) => setFilters((prev) => ({ ...prev, experience: e.target.value }))}
                className="w-full h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]"
              >
                <option value="All">{t.directory.expFilter}: {lang === 'bn' ? 'সব' : 'All'}</option>
                <option value="1-3">1–3 {lang === 'bn' ? 'বছর' : 'yrs'}</option>
                <option value="3-5">3–5 {lang === 'bn' ? 'বছর' : 'yrs'}</option>
                <option value="5-10">5–10 {lang === 'bn' ? 'বছর' : 'yrs'}</option>
                <option value="10+">10+ {lang === 'bn' ? 'বছর' : 'yrs'}</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label={t.directory.availabilityFilter}
                value={filters.availability}
                onChange={(e) => setFilters((prev) => ({ ...prev, availability: e.target.value }))}
                className="w-full h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B5D3B]"
              >
                <option value="All">{t.directory.availabilityFilter}: {lang === 'bn' ? 'সব' : 'All'}</option>
                <option value="Available Now">{lang === 'bn' ? 'এখনই প্রস্তুত' : 'Available Now'}</option>
                <option value="Available This Week">{lang === 'bn' ? 'এই সপ্তাহে প্রস্তুত' : 'Available This Week'}</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200">
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-3">
                <label htmlFor="salary-range" className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                  {t.directory.salaryFilter}:{' '}
                  <span className="text-[#0B5D3B] tabular-nums">
                    ৳{filters.maxSalary.toLocaleString('en-US')}
                  </span>
                </label>
                <input
                  id="salary-range"
                  type="range"
                  min={18000}
                  max={28000}
                  step={500}
                  value={filters.maxSalary}
                  onChange={(e) => setFilters((prev) => ({ ...prev, maxSalary: Number(e.target.value) }))}
                  className="w-32 accent-[#0B5D3B] cursor-pointer"
                />
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="rating-filter" className="text-xs font-semibold text-slate-700">
                  {t.directory.ratingFilter}:
                </label>
                <select
                  id="rating-filter"
                  value={filters.minRating}
                  onChange={(e) => setFilters((prev) => ({ ...prev, minRating: e.target.value }))}
                  className="h-9 px-2.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-800"
                >
                  <option value="All">{lang === 'bn' ? 'সব' : 'Any'}</option>
                  <option value="4.6">4.6+</option>
                  <option value="4.8">4.8+</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, savedOnly: !prev.savedOnly }))}
                className={`h-9 px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors whitespace-nowrap cursor-pointer ${
                  filters.savedOnly
                    ? 'bg-[#0B5D3B] text-white border-[#0B5D3B]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#0B5D3B]'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${filters.savedOnly ? 'fill-white' : 'text-[#F59E0B]'}`} />
                <span>{t.directory.savedOnly}</span>
                <span className="tabular-nums">({savedDriverIds.length})</span>
              </button>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-slate-600 tabular-nums">
                {filteredDrivers.length} {t.directory.showingCount}
              </span>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-[#0B5D3B] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.directory.resetFilters}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Driver Grid */}
        {filteredDrivers.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-10 text-center space-y-3">
            <p className="text-lg font-bold text-slate-900">{t.directory.noResultsTitle}</p>
            <p className="text-sm text-slate-600">{t.directory.noResultsDesc}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-[#0B5D3B] text-white text-sm font-semibold cursor-pointer"
            >
              {t.directory.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDrivers.map((drv) => {
              const isSaved = savedDriverIds.includes(drv.id);
              return (
                <article
                  key={drv.id}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-[#0B5D3B]/60 transition-all duration-200 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Top Portrait Image */}
                    <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                      <img
                        src={drv.photo}
                        alt={drv.name}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                      <button
                        type="button"
                        onClick={() => onToggleSave(drv.id)}
                        aria-label={isSaved ? `Remove ${drv.name} from saved` : `Save ${drv.name}`}
                        className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 border border-slate-200 flex items-center justify-center text-slate-700 hover:text-rose-600 transition-colors cursor-pointer"
                      >
                        <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
                      </button>
                    </div>

                    {/* Card Details */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-1.5">
                            <span>{drv.name}</span>
                            <ShieldCheck className="w-4 h-4 text-[#0B5D3B] shrink-0" aria-label="Verified" />
                          </h3>
                          {/* Unboxed typographic metadata */}
                          <p className="text-xs text-slate-600 mt-0.5 flex flex-wrap items-center gap-1.5 tabular-nums">
                            <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                              <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                              {drv.rating.toFixed(1)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{drv.reviewsCount} {t.directory.reviews}</span>
                            <span aria-hidden="true">·</span>
                            <span>{drv.experienceYears} {t.directory.yearsExp}</span>
                          </p>
                        </div>
                      </div>

                      <div className="text-sm text-slate-700 space-y-1.5 pt-1 border-t border-slate-100">
                        <p className="flex items-center gap-1.5 font-medium text-slate-900">
                          <MapPin className="w-4 h-4 text-[#0B5D3B] shrink-0" />
                          <span>{drv.location}</span>
                          <span aria-hidden="true" className="text-slate-400">·</span>
                          <span className="text-xs text-slate-600">{drv.carTypes.join(', ')}</span>
                        </p>
                        <p className="text-xs text-slate-600 line-clamp-2">
                          {lang === 'bn' ? drv.previousWorkplaceBn : drv.previousWorkplaceEn}
                        </p>
                        <p className="text-xs font-medium text-[#0B5D3B]">
                          {drv.availability === 'Available Now'
                            ? lang === 'bn'
                              ? 'এখনই কাজের জন্য প্রস্তুত'
                              : 'Available Now'
                            : lang === 'bn'
                            ? 'এই সপ্তাহে প্রস্তুত'
                            : 'Available This Week'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-5 pb-5 pt-3 border-t border-slate-100 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-slate-900 tabular-nums">
                          ৳{drv.salaryExpectation.toLocaleString('en-US')}
                        </span>
                        <span className="text-xs text-slate-500">{t.directory.perMonth}</span>
                      </div>

                      <span className="text-xs font-medium text-slate-600 inline-flex items-center gap-1">
                        {isSubscribed ? (
                          <>
                            <Unlock className="w-3.5 h-3.5 text-[#0B5D3B]" />
                            <span className="text-[#0B5D3B] font-semibold tabular-nums">{drv.phone}</span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-3.5 h-3.5 text-slate-400" />
                            <span>{t.directory.contactLocked}</span>
                          </>
                        )}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectDriver(drv)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#0B5D3B] hover:bg-[#08472D] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t.directory.viewProfile}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
