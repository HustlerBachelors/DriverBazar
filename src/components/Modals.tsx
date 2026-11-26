import React, { useState } from 'react';
import { X, CheckCircle2, Lock, ShieldCheck, LogOut, Calendar, Heart } from 'lucide-react';
import { BookingRecord, Language, UserAccount, UserRole } from '../types';
import { copy } from '../i18n/translations';
import {
  activateSubscription,
  loginUser,
  loginWithGoogle,
  logoutUser,
  registerUser,
} from '../services/dataService';

interface AuthModalProps {
  open: boolean;
  lang: Language;
  user: UserAccount | null;
  isSubscribed: boolean;
  bookings: BookingRecord[];
  savedCount: number;
  onClose: () => void;
  onAuthChange: (user: UserAccount | null) => void;
  onOpenSubscription: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  lang,
  user,
  isSubscribed,
  bookings,
  savedCount,
  onClose,
  onAuthChange,
  onOpenSubscription,
}) => {
  const t = copy[lang];
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [role, setRole] = useState<UserRole>('owner');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const account = await loginWithGoogle(role, phone);
      onAuthChange(account);
      onClose();
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : lang === 'bn'
          ? 'Google লগইন সম্পন্ন করা যায়নি।'
          : 'Could not complete Google sign-in.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (phone.trim().length < 10 || password.length < 6) {
      setError(
        lang === 'bn'
          ? 'সঠিক মোবাইল নম্বর এবং কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন।'
          : 'Enter a valid phone number and at least a 6-character password.'
      );
      return;
    }

    setLoading(true);
    try {
      if (mode === 'signup') {
        if (!name.trim()) {
          setError(lang === 'bn' ? 'আপনার নাম লিখুন।' : 'Please enter your full name.');
          setLoading(false);
          return;
        }
        const created = await registerUser({ name, phone, password, role });
        onAuthChange(created);
      } else {
        const loggedIn = await loginUser({ phone, password });
        onAuthChange(loggedIn);
      }
      setPassword('');
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Authentication error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    onAuthChange(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 sm:p-7 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {user ? user.name : t.modals.authTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {user
                ? `${user.email || user.phone} · ${user.role === 'owner' ? t.modals.roleOwner : t.modals.roleDriver}`
                : t.modals.authSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
            aria-label={t.modals.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {user ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700">
                  {lang === 'bn' ? 'সাবস্ক্রিপশন অবস্থা' : 'Subscription Status'}
                </span>
                {isSubscribed ? (
                  <span className="font-bold text-[#0B5D3B] inline-flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    {lang === 'bn' ? 'সক্রিয় (৳৯৯/মাস)' : 'Active (৳99/mo)'}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenSubscription();
                    }}
                    className="text-xs font-bold text-[#0B5D3B] underline cursor-pointer"
                  >
                    {t.pricing.subscribeCta}
                  </button>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 inline-flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-[#F59E0B]" />
                  {t.directory.savedOnly}
                </span>
                <span className="font-bold tabular-nums">{savedCount}</span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#0B5D3B]" />
                <span>{lang === 'bn' ? 'আপনার সাম্প্রতিক বুকিং' : 'Your Recent Bookings'}</span>
              </p>
              {bookings.length === 0 ? (
                <p className="text-xs text-slate-500">
                  {lang === 'bn' ? 'এখনো কোনো বুকিং নেই।' : 'No bookings recorded yet.'}
                </p>
              ) : (
                <div className="space-y-2 max-h-44 overflow-y-auto">
                  {bookings.slice(0, 4).map((b) => (
                    <div key={b.id} className="p-3 rounded-xl border border-slate-200 text-xs space-y-0.5">
                      <p className="font-bold text-slate-900">
                        {b.id} · {b.driverName || b.carType}
                      </p>
                      <p className="text-slate-600">
                        {b.pickupLocation} · {b.date} {b.time}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full py-2.5 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 text-sm font-semibold text-slate-800 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.modals.logout}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Role Toggle */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole('owner')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                  role === 'owner'
                    ? 'border-[#0B5D3B] bg-[#0B5D3B]/10 text-[#0B5D3B]'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                {t.modals.roleOwner}
              </button>
              <button
                type="button"
                onClick={() => setRole('driver')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                  role === 'driver'
                    ? 'border-[#0B5D3B] bg-[#0B5D3B]/10 text-[#0B5D3B]'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                {t.modals.roleDriver}
              </button>
            </div>

            {/* Firebase Google Sign-In */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-60"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                <path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.22 1.16-3.24 0-5.99-2.19-6.97-5.14H1.03v3.14C3.04 21.14 7.22 24 12 24Z" />
                <path fill="#FBBC05" d="M5.03 14.01A7.2 7.2 0 0 1 4.65 12c0-.7.13-1.38.38-2.01V6.85H1.03A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.03 5.15l4-3.14Z" />
                <path fill="#EA4335" d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.22 0 3.04 2.86 1.03 6.85l4 3.14C6.01 6.94 8.76 4.75 12 4.75Z" />
              </svg>
              <span>
                {lang === 'bn' ? 'Google দিয়ে লগইন করুন' : 'Continue with Google'}
              </span>
            </button>

            <div className="flex items-center gap-3 text-xs text-slate-400">
              <div className="h-px flex-1 bg-slate-200" />
              <span>{lang === 'bn' ? 'অথবা মোবাইল নম্বর দিয়ে' : 'or with phone'}</span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                  className={`py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    mode === 'login' ? 'bg-white text-[#0B5D3B] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {t.modals.loginTab}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError('');
                  }}
                  className={`py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    mode === 'signup' ? 'bg-white text-[#0B5D3B] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {t.modals.signupTab}
                </button>
              </div>

              {error && <p className="text-xs font-semibold text-rose-700">{error}</p>}

              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.modals.fullName}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm"
                    required
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.modals.phoneNumber}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.modals.password}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#0B5D3B] hover:bg-[#08472D] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
              >
                {mode === 'login' ? t.modals.submitLogin : t.modals.submitSignup}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

interface SubscriptionModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
  onActivated: (updatedUser: UserAccount | null) => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  open,
  lang,
  onClose,
  onActivated,
}) => {
  const t = copy[lang];
  const [method, setMethod] = useState<'bKash' | 'Nagad' | 'Card'>('bKash');
  const [accountRef, setAccountRef] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  if (!open) return null;

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (accountRef.trim().length < 4) {
      setError(
        lang === 'bn'
          ? 'সঠিক bKash/Nagad নম্বর অথবা কার্ডের শেষ ৪ সংখ্যা দিন।'
          : 'Please enter a valid bKash/Nagad number or card digits.'
      );
      return;
    }

    const updated = await activateSubscription(method, accountRef.trim());
    setDone(true);
    onActivated(updated);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 sm:p-7 space-y-5 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#0B5D3B]" />
              <span>{t.modals.subTitle}</span>
            </h2>
            <p className="text-xs text-slate-600">{t.modals.subSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              onClose();
            }}
            className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
            aria-label={t.modals.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {done ? (
          <div className="p-5 rounded-2xl bg-[#0B5D3B]/10 border border-[#0B5D3B]/25 space-y-3 text-center">
            <CheckCircle2 className="w-10 h-10 text-[#0B5D3B] mx-auto" />
            <p className="text-base font-bold text-slate-900">
              {lang === 'bn'
                ? 'অভিনন্দন! ৯৯ টাকা সাবস্ক্রিপশন সক্রিয় হয়েছে'
                : '99 Taka Monthly Subscription Activated!'}
            </p>
            <p className="text-xs text-slate-700">
              {lang === 'bn'
                ? 'এখন সকল যাচাইকৃত চালকের মোবাইল নম্বর, NID ও BRTA লাইসেন্স তথ্য আনলক করা হয়েছে।'
                : 'All verified driver phone numbers, NID records, and BRTA licence details are now unlocked.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setDone(false);
                onClose();
              }}
              className="w-full py-2.5 rounded-xl bg-[#0B5D3B] text-white text-sm font-semibold cursor-pointer"
            >
              {lang === 'bn' ? 'চালকদের প্রোফাইল দেখুন' : 'Browse Unlocked Drivers'}
            </button>
          </div>
        ) : (
          <form onSubmit={handlePay} className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">{t.pricing.planName}</span>
              <span className="text-2xl font-bold text-[#0B5D3B] tabular-nums">৳99</span>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-700 mb-2">{t.modals.payMethod}</p>
              <div className="grid grid-cols-3 gap-2">
                {(['bKash', 'Nagad', 'Card'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMethod(m)}
                    className={`py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                      method === m
                        ? 'border-[#0B5D3B] bg-[#0B5D3B] text-white'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="text-xs font-semibold text-rose-700">{error}</p>}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.modals.walletOrCard}
              </label>
              <input
                type="text"
                value={accountRef}
                onChange={(e) => setAccountRef(e.target.value)}
                placeholder={method === 'Card' ? '4532 •••• •••• 1234' : '017XXXXXXXX'}
                className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm tabular-nums"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 hover:text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>{t.modals.confirmPay}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

interface LegalModalProps {
  tab: 'privacy' | 'terms' | null;
  lang: Language;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ tab, lang, onClose }) => {
  if (!tab) return null;
  const t = copy[lang];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 sm:p-7 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {tab === 'privacy' ? t.footer.privacy : t.footer.terms}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
            aria-label={t.modals.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="text-sm text-slate-600 leading-relaxed space-y-3">
          {tab === 'privacy' ? (
            <>
              <p>
                {lang === 'bn'
                  ? 'DriverBazar গাড়ির মালিক ও চালকদের মোবাইল নম্বর, NID ও ড্রাইভিং লাইসেন্সের তথ্য কেবল নিরাপত্তা যাচাই ও যোগাযোগের উদ্দেশ্যে সংরক্ষণ করে।'
                  : 'DriverBazar stores owner and driver phone numbers, NID records, and BRTA licence documents solely for identity verification and safe hiring connections.'}
              </p>
              <p>
                {lang === 'bn'
                  ? '৯৯ টাকার সক্রিয় সাবস্ক্রিপশন ছাড়া কোনো চালকের ব্যক্তিগত মোবাইল নম্বর উন্মুক্ত করা হয় না।'
                  : 'Driver personal phone numbers remain masked until an owner activates the 99 taka monthly subscription.'}
              </p>
            </>
          ) : (
            <>
              <p>
                {lang === 'bn'
                  ? 'গাড়ির মালিকেরা মাসিক ৯৯ টাকা সাবস্ক্রিপশনের মাধ্যমে যাচাইকৃত চালকদের সাথে যোগাযোগ ও টেস্ট ড্রাইভ বুক করতে পারবেন। মাসিক নিয়োগ সম্পন্ন হলে চালকের প্রথম মাসের বেতনের ১০–২০% সার্ভিস কমিশন প্রযোজ্য হয়।'
                  : 'Car owners receive 30-day access to driver contacts and test-drive scheduling for 99 taka/month. Upon confirmed monthly hiring, a one-time 10–20% commission applies to the driver’s first month salary only.'}
              </p>
              <p>
                {lang === 'bn'
                  ? 'সিঙ্গেল রাইডের ক্ষেত্রে সর্বনিম্ন বেস ভাড়া ৫০০ টাকা এবং দূরত্ব অনুযায়ী অতিরিক্ত কিলোমিটার চার্জ প্রযোজ্য।'
                  : 'Single-ride bookings for your personal vehicle start at 500 taka base fare plus per-kilometer distance charges.'}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
