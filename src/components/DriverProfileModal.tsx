import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Award,
  Phone,
  Lock,
  Unlock,
  Star,
  MapPin,
  Clock,
  Globe,
  Car,
  Heart,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { BookingRecord, CarType, Driver, Language } from '../types';
import { copy } from '../i18n/translations';
import { addDriverReview, createBooking } from '../services/dataService';

interface DriverProfileModalProps {
  driver: Driver | null;
  lang: Language;
  isSubscribed: boolean;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (driverId: string) => void;
  onOpenSubscription: () => void;
  onBookSingleRideForDriver: (driver: Driver) => void;
  onBookingCreated: (booking: BookingRecord) => void;
  onReviewAdded: () => void;
}

export const DriverProfileModal: React.FC<DriverProfileModalProps> = ({
  driver,
  lang,
  isSubscribed,
  isSaved,
  onClose,
  onToggleSave,
  onOpenSubscription,
  onBookSingleRideForDriver,
  onBookingCreated,
  onReviewAdded,
}) => {
  const t = copy[lang];
  const [activeAction, setActiveAction] = useState<'none' | 'test-drive' | 'monthly-hire'>('none');
  const [date, setDate] = useState('2026-11-28');
  const [time, setTime] = useState('10:30');
  const [pickup, setPickup] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [carType, setCarType] = useState<CarType>('Sedan');
  const [bookingSuccess, setBookingSuccess] = useState<BookingRecord | null>(null);
  const [formError, setFormError] = useState('');

  const [reviewName, setReviewName] = useState('');
  const [reviewArea, setReviewArea] = useState('Gulshan');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSavedMsg, setReviewSavedMsg] = useState('');

  if (!driver) return null;

  const ratingBars = [
    { stars: 5, pct: Math.round((driver.rating / 5) * 86) },
    { stars: 4, pct: 11 },
    { stars: 3, pct: 3 },
    { stars: 2, pct: 0 },
    { stars: 1, pct: 0 },
  ];

  const handleConfirmAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!ownerName.trim() || !ownerPhone.trim()) {
      setFormError(
        lang === 'bn'
          ? 'অনুগ্রহ করে আপনার নাম ও সঠিক মোবাইল নম্বর দিন।'
          : 'Please enter your name and valid mobile number.'
      );
      return;
    }

    if (activeAction === 'test-drive' && !pickup.trim()) {
      setFormError(
        lang === 'bn' ? 'অনুগ্রহ করে টেস্ট ড্রাইভের ঠিকানা লিখুন।' : 'Please enter the pickup address in Dhaka.'
      );
      return;
    }

    const record = await createBooking({
      type: activeAction === 'test-drive' ? 'test-drive' : 'monthly-hire',
      driverId: driver.id,
      driverName: driver.name,
      ownerName: ownerName.trim(),
      ownerPhone: ownerPhone.trim(),
      pickupLocation: pickup.trim() || driver.location,
      carType,
      date,
      time,
    });
    setBookingSuccess(record);
    onBookingCreated(record);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewText.trim()) return;
    await addDriverReview(driver.id, {
      ownerName: reviewName.trim(),
      ownerArea: reviewArea,
      rating: reviewRating,
      commentBn: reviewText.trim(),
      commentEn: reviewText.trim(),
    });
    setReviewName('');
    setReviewText('');
    setReviewSavedMsg(
      lang === 'bn' ? 'আপনার মূল্যবান রিভিউ যুক্ত হয়েছে!' : 'Your review has been published!'
    );
    onReviewAdded();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={driver.name}
    >
      <div className="bg-white rounded-2xl border border-slate-200 max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-xl">
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-5 sm:px-7 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">{driver.name}</h2>
            <span className="text-xs font-semibold text-[#0B5D3B] inline-flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" />
              {t.profile.verifiedNid}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(driver.id)}
              className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:text-rose-600 cursor-pointer"
              aria-label="Save driver"
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label={t.modals.close}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-8">
          {/* Header Summary */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4 aspect-square rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={driver.photo}
                alt={driver.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="md:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-700">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B5D3B]">
                  <ShieldCheck className="w-4 h-4" />
                  {t.profile.verifiedNid}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B5D3B]">
                  <Award className="w-4 h-4" />
                  {t.profile.verifiedLicence}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-bold text-slate-900 tabular-nums">
                  <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                  {driver.rating.toFixed(1)} ({driver.reviewsCount} {t.directory.reviews})
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm border-y border-slate-200 py-4">
                <div className="flex items-start gap-2.5">
                  <Car className="w-4 h-4 text-[#0B5D3B] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">{t.profile.carsDriven}</p>
                    <p className="font-semibold text-slate-900">{driver.carTypes.join(', ')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0B5D3B] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">{t.profile.areasServed}</p>
                    <p className="font-semibold text-slate-900">{driver.areasServed.join(', ')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0B5D3B] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">{t.profile.workingHours}</p>
                    <p className="font-semibold text-slate-900">
                      {lang === 'bn' ? driver.workingHoursBn : driver.workingHoursEn}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Globe className="w-4 h-4 text-[#0B5D3B] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">{t.profile.languages}</p>
                    <p className="font-semibold text-slate-900">{driver.languages.join(', ')}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500">{t.profile.salaryExpected}</p>
                  <p className="text-2xl font-bold text-slate-900 tabular-nums">
                    ৳{driver.salaryExpectation.toLocaleString('en-US')}
                    <span className="text-sm font-normal text-slate-500">{t.directory.perMonth}</span>
                  </p>
                </div>

                {/* Primary Profile Action Buttons */}
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setBookingSuccess(null);
                      setActiveAction('test-drive');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#0B5D3B] hover:bg-[#08472D] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {t.profile.requestTestDrive}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBookingSuccess(null);
                      setActiveAction('monthly-hire');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 hover:text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {t.profile.hireMonthly}
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookSingleRideForDriver(driver)}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 hover:border-[#0B5D3B] text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {t.profile.bookSingleRide}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Contact & Verification Box (Subscription Locked vs Unlocked) */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  {isSubscribed ? (
                    <Unlock className="w-4 h-4 text-[#0B5D3B]" />
                  ) : (
                    <Lock className="w-4 h-4 text-[#F59E0B]" />
                  )}
                  <span>{t.profile.contactDetails}</span>
                </h3>

                {isSubscribed ? (
                  <div className="text-sm text-slate-700 space-y-1 tabular-nums">
                    <p>
                      <span className="font-semibold">{lang === 'bn' ? 'মোবাইল:' : 'Phone:'}</span>{' '}
                      <span className="text-[#0B5D3B] font-bold">{driver.phone}</span>
                    </p>
                    <p>
                      <span className="font-semibold">NID:</span> {driver.nidMasked} ·{' '}
                      <span className="font-semibold">BRTA Licence:</span> {driver.licenceNumber}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="text-sm text-slate-600">{t.profile.lockedNotice}</p>
                    <p className="text-sm font-mono text-slate-400 select-none blur-[3px] tabular-nums">
                      +880 1712-994411 · NID-1985442190 · DK-DL-2016-44109
                    </p>
                  </div>
                )}
              </div>

              {isSubscribed ? (
                <a
                  href={`tel:${driver.phone.replace(/\s+/g, '')}`}
                  className="px-5 py-2.5 rounded-xl bg-[#0B5D3B] hover:bg-[#08472D] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap self-start sm:self-center"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t.profile.callDriver}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenSubscription}
                  className="px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 hover:text-white text-sm font-semibold whitespace-nowrap self-start sm:self-center cursor-pointer"
                >
                  {t.profile.subscribeBtn}
                </button>
              )}
            </div>
          </div>

          {/* Inline Test Drive / Monthly Hire Request Form */}
          {activeAction !== 'none' && (
            <div className="rounded-2xl border border-[#0B5D3B]/30 bg-[#0B5D3B]/5 p-5 sm:p-6 space-y-4">
              {bookingSuccess ? (
                <div className="space-y-2 text-slate-900">
                  <p className="font-bold text-lg text-[#0B5D3B] flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>
                      {lang === 'bn'
                        ? `অনুরোধ নিশ্চিত হয়েছে (${bookingSuccess.id})`
                        : `Request Confirmed (${bookingSuccess.id})`}
                    </span>
                  </p>
                  <p className="text-sm text-slate-700">
                    {lang === 'bn'
                      ? `${driver.name}-এর সাথে ${bookingSuccess.date} তারিখে ${bookingSuccess.time} টায় (${bookingSuccess.pickupLocation}) আপনার অনুরোধ সংরক্ষিত হয়েছে। আমাদের ঢাকা সাপোর্ট টিম শীঘ্রই কল করবে।`
                      : `Your request with ${driver.name} for ${bookingSuccess.date} at ${bookingSuccess.time} (${bookingSuccess.pickupLocation}) is saved. Our Dhaka support team will confirm shortly.`}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleConfirmAction} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#0B5D3B]" />
                      <span>
                        {activeAction === 'test-drive'
                          ? t.profile.testDriveFormTitle
                          : lang === 'bn'
                          ? `${driver.name}-কে মাসিক নিয়োগের অনুরোধ`
                          : `Request Monthly Hire for ${driver.name}`}
                      </span>
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveAction('none')}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      {t.modals.close}
                    </button>
                  </div>

                  {formError && <p className="text-xs font-semibold text-rose-700">{formError}</p>}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder={t.monthly.ownerName}
                      className="h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm"
                      required
                    />
                    <input
                      type="tel"
                      value={ownerPhone}
                      onChange={(e) => setOwnerPhone(e.target.value)}
                      placeholder={t.profile.phoneLabel}
                      className="h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm"
                      required
                    />
                    <select
                      value={carType}
                      onChange={(e) => setCarType(e.target.value as CarType)}
                      className="h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm"
                    >
                      {driver.carTypes.map((ct) => (
                        <option key={ct} value={ct}>
                          {ct}
                        </option>
                      ))}
                    </select>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm"
                      required
                    />
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm"
                      required
                    />
                    <input
                      type="text"
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      placeholder={t.profile.pickupLabel}
                      className="h-11 px-3 rounded-xl bg-white border border-slate-200 text-sm"
                      required={activeAction === 'test-drive'}
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#0B5D3B] hover:bg-[#08472D] text-white text-sm font-semibold cursor-pointer"
                  >
                    {activeAction === 'test-drive'
                      ? t.profile.confirmTestDrive
                      : lang === 'bn'
                      ? 'মাসিক নিয়োগ অনুরোধ পাঠান'
                      : 'Confirm Monthly Hire Request'}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Experience Timeline */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900">{t.profile.experienceTitle}</h3>
            <div className="space-y-3">
              {driver.timeline.map((item, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">
                      {lang === 'bn' ? item.employerBn : item.employerEn}
                    </p>
                    <p className="text-xs text-slate-500">
                      {item.carModel} · {item.area}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#0B5D3B] tabular-nums">{item.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Rating Breakdown & Written Reviews */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-slate-200">
            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-base font-bold text-slate-900">{t.profile.ratingBreakdown}</h3>
              <div className="space-y-2">
                {ratingBars.map((b) => (
                  <div key={b.stars} className="flex items-center gap-3 text-xs tabular-nums">
                    <span className="w-8 font-semibold text-slate-700">{b.stars} ★</span>
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#F59E0B]" style={{ width: `${b.pct}%` }} />
                    </div>
                    <span className="w-9 text-right text-slate-500">{b.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-base font-bold text-slate-900">{t.profile.ownerReviews}</h3>
              <div className="space-y-3">
                {driver.reviews.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">
                        {rev.ownerName} · <span className="font-normal text-slate-500">{rev.ownerArea}</span>
                      </span>
                      <span className="font-semibold text-[#F59E0B] tabular-nums">{rev.rating}.0 ★</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {lang === 'bn' ? rev.commentBn : rev.commentEn}
                    </p>
                    <p className="text-[11px] text-slate-400">{rev.date}</p>
                  </div>
                ))}
              </div>

              {/* Add Review Form */}
              <form onSubmit={handleReviewSubmit} className="p-4 rounded-xl border border-slate-200 space-y-3">
                <p className="text-sm font-bold text-slate-900">{t.profile.addReviewTitle}</p>
                {reviewSavedMsg && (
                  <p className="text-xs font-semibold text-[#0B5D3B]">{reviewSavedMsg}</p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder={t.monthly.ownerName}
                    className="h-10 px-3 rounded-lg border border-slate-200 text-xs"
                    required
                  />
                  <input
                    type="text"
                    value={reviewArea}
                    onChange={(e) => setReviewArea(e.target.value)}
                    placeholder={t.hero.locationLabel}
                    className="h-10 px-3 rounded-lg border border-slate-200 text-xs"
                  />
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="h-10 px-3 rounded-lg border border-slate-200 text-xs"
                  >
                    <option value={5}>5 ★</option>
                    <option value={4}>4 ★</option>
                    <option value={3}>3 ★</option>
                  </select>
                </div>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder={t.profile.reviewPlaceholder}
                  rows={2}
                  className="w-full p-3 rounded-lg border border-slate-200 text-xs"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#0B5D3B] text-white text-xs font-semibold cursor-pointer"
                >
                  {t.profile.submitReview}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
