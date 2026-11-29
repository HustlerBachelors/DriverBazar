import React, { useState } from 'react';
import { Navigation, Clock, CheckCircle2, Star, ShieldCheck } from 'lucide-react';
import { BookingRecord, CarType, Driver, Language } from '../types';
import { CAR_TYPES, EVENING_RIDE_IMAGE } from '../data/drivers';
import { copy } from '../i18n/translations';
import { createBooking } from '../services/dataService';

interface SingleRideSectionProps {
  lang: Language;
  drivers: Driver[];
  preselectedDriver: Driver | null;
  onSelectDriverForRide: (driver: Driver) => void;
  onBookingCreated: (booking: BookingRecord) => void;
}

export const SingleRideSection: React.FC<SingleRideSectionProps> = ({
  lang,
  drivers,
  preselectedDriver,
  onSelectDriverForRide,
  onBookingCreated,
}) => {
  const t = copy[lang];
  const [pickup, setPickup] = useState('Banani Road 11, Dhaka');
  const [destination, setDestination] = useState('Dhanmondi Road 27, Dhaka');
  const [distanceKm, setDistanceKm] = useState(10);
  const [date, setDate] = useState('2026-11-26');
  const [time, setTime] = useState('21:30');
  const [carType, setCarType] = useState<CarType>('Sedan');
  const [phone, setPhone] = useState('');
  const [confirmedRide, setConfirmedRide] = useState<BookingRecord | null>(null);
  const [error, setError] = useState('');
  const [imgError, setImgError] = useState(false);

  const nearbyDrivers = drivers.filter((d) => d.availability === 'Available Now').slice(0, 5);
  const activeDriver = preselectedDriver || nearbyDrivers[0];

  const baseFare = 500;
  const perKmRate = 35;
  const distanceCharge = distanceKm * perKmRate;
  const totalEstimate = baseFare + distanceCharge;

  const handleBookRide = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!pickup.trim() || !destination.trim() || phone.trim().length < 10) {
      setError(
        lang === 'bn'
          ? 'অনুগ্রহ করে পিকআপ, গন্তব্য এবং সঠিক মোবাইল নম্বর দিন।'
          : 'Please enter pickup, destination, and a valid contact phone number.'
      );
      return;
    }

    const record = await createBooking({
      type: 'single-ride',
      driverId: activeDriver?.id,
      driverName: activeDriver?.name,
      ownerName: lang === 'bn' ? 'গাড়ির মালিক' : 'Car Owner',
      ownerPhone: phone.trim(),
      pickupLocation: pickup.trim(),
      destination: destination.trim(),
      distanceKm,
      estimatedFare: totalEstimate,
      carType,
      date,
      time,
    });
    setConfirmedRide(record);
    onBookingCreated(record);
  };

  return (
    <section id="single-ride" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            {t.singleRide.title}
          </h2>
          <p className="text-base text-slate-600">{t.singleRide.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Story Image + Nearby Available Drivers */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 relative min-h-[240px]">
              {!imgError ? (
                <img
                  src={EVENING_RIDE_IMAGE}
                  alt="Driver arriving in Banani Dhaka for single ride"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-64 object-cover"
                />
              ) : (
                <div className="w-full h-64 bg-[#0B5D3B]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 flex flex-col justify-end text-white space-y-1.5">
                <h3 className="text-lg font-bold">{t.singleRide.storyTitle}</h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {t.singleRide.storyDesc}
                </p>
              </div>
            </div>

            {/* Nearby Available Drivers List */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Navigation className="w-4 h-4 text-[#0B5D3B]" />
                <span>{t.singleRide.nearbyTitle}</span>
              </h3>
              <div className="space-y-2.5">
                {nearbyDrivers.map((drv) => {
                  const isSelected = activeDriver?.id === drv.id;
                  return (
                    <div
                      key={drv.id}
                      className={`p-3 rounded-xl border transition-colors flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-white border-[#0B5D3B] shadow-xs'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={drv.photo}
                          alt={drv.name}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 rounded-full object-cover object-top shrink-0 border border-slate-200"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 truncate flex items-center gap-1">
                            <span>{drv.name}</span>
                            <ShieldCheck className="w-3.5 h-3.5 text-[#0B5D3B] shrink-0" />
                          </p>
                          <p className="text-xs text-slate-600 tabular-nums flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center gap-0.5 font-semibold text-slate-800">
                              <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                              {drv.rating}
                            </span>
                            <span>·</span>
                            <span>{drv.distanceKm} {t.singleRide.away}</span>
                            <span>·</span>
                            <span className="inline-flex items-center gap-0.5 text-[#0B5D3B] font-medium">
                              <Clock className="w-3 h-3" />
                              {drv.arrivalMinutes} {t.singleRide.arrival}
                            </span>
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectDriverForRide(drv)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#0B5D3B] text-white'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                        }`}
                      >
                        {isSelected ? t.singleRide.selectedDriver : t.singleRide.selectDriver}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Single Ride Booking Form + Live Taka Estimate */}
          <div className="lg:col-span-6 bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
            <h3 className="text-lg font-bold text-slate-900">{t.singleRide.formTitle}</h3>

            {confirmedRide && (
              <div className="p-4 rounded-xl bg-white border border-[#0B5D3B]/30 space-y-1.5 text-sm">
                <p className="font-bold text-[#0B5D3B] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {lang === 'bn'
                      ? `সিঙ্গেল রাইড বুকিং নিশ্চিত হয়েছে (${confirmedRide.id})`
                      : `Single Ride Confirmed (${confirmedRide.id})`}
                  </span>
                </p>
                <p className="text-xs text-slate-700">
                  {lang === 'bn'
                    ? `চালক ${confirmedRide.driverName} (${confirmedRide.date}, ${confirmedRide.time}) ${confirmedRide.pickupLocation} থেকে ${confirmedRide.destination} পর্যন্ত আপনার ${confirmedRide.carType} চালাবেন। আনুমানিক ভাড়া: ৳${confirmedRide.estimatedFare?.toLocaleString('en-US')}।`
                    : `Driver ${confirmedRide.driverName} is scheduled for ${confirmedRide.date} at ${confirmedRide.time} from ${confirmedRide.pickupLocation} to ${confirmedRide.destination}. Estimated fare: ৳${confirmedRide.estimatedFare?.toLocaleString('en-US')}.`}
                </p>
              </div>
            )}

            {error && <p className="text-xs font-semibold text-rose-700">{error}</p>}

            <form onSubmit={handleBookRide} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.singleRide.pickup}
                </label>
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.singleRide.destination}
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm"
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
                  <label htmlFor="ride-distance">{t.singleRide.distanceLabel}</label>
                  <span className="text-[#0B5D3B] tabular-nums">{distanceKm} km</span>
                </div>
                <input
                  id="ride-distance"
                  type="range"
                  min={2}
                  max={45}
                  value={distanceKm}
                  onChange={(e) => setDistanceKm(Number(e.target.value))}
                  className="w-full accent-[#0B5D3B] cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.singleRide.date}
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.singleRide.time}
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.singleRide.carType}
                  </label>
                  <select
                    value={carType}
                    onChange={(e) => setCarType(e.target.value as CarType)}
                    className="w-full h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm"
                  >
                    {CAR_TYPES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.singleRide.phone}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm"
                    required
                  />
                </div>
              </div>

              {/* Dynamic Fare Breakdown */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2 text-sm tabular-nums">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  {t.singleRide.estimateTitle}
                </p>
                <div className="flex justify-between text-slate-600">
                  <span>{t.singleRide.baseFare}</span>
                  <span>৳{baseFare}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>
                    {t.singleRide.distanceFare} ({distanceKm} km)
                  </span>
                  <span>৳{distanceCharge.toLocaleString('en-US')}</span>
                </div>
                <div className="flex justify-between font-bold text-slate-900 pt-2 border-t border-slate-100 text-base">
                  <span>{t.singleRide.totalEstimate}</span>
                  <span className="text-[#0B5D3B]">৳{totalEstimate.toLocaleString('en-US')}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl bg-[#0B5D3B] hover:bg-[#08472D] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {t.singleRide.bookBtn} ({activeDriver?.name})
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
