import React, { useState } from 'react';
import { Menu, X, User, CheckCircle2, Heart } from 'lucide-react';
import { Language, UserAccount } from '../types';
import { copy } from '../i18n/translations';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  user: UserAccount | null;
  isSubscribed: boolean;
  savedCount: number;
  onOpenAuth: () => void;
  onOpenSubscription: () => void;
  onShowSaved: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  user,
  isSubscribed,
  savedCount,
  onOpenAuth,
  onOpenSubscription,
  onShowSaved,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = copy[lang];

  const navLinks = [
    { href: '#find-driver', label: t.nav.findDriver },
    { href: '#monthly-driver', label: t.nav.monthlyDriver },
    { href: '#single-ride', label: t.nav.singleRide },
    { href: '#for-drivers', label: t.nav.forDrivers },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#how-it-works', label: t.nav.howItWorks },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#0B5D3B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5D3B] rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-[#0B5D3B] text-white flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="2.5" fill="#F59E0B" stroke="none" />
              <path d="M12 3v6.5M4.5 16.5l5.3-3M19.5 16.5l-5.3-3" />
            </svg>
          </span>
          <span>DriverBazar</span>
        </a>

        {/* Zone 2: Clean Typography Nav Links */}
        <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-700">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0B5D3B] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#0B5D3B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & Primary Account Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          {savedCount > 0 && (
            <button
              type="button"
              onClick={onShowSaved}
              title={t.directory.savedOnly}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-[#0B5D3B] border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
              <span className="tabular-nums">{savedCount}</span>
            </button>
          )}

          <div
            className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200 shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('bn')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'bn' ? 'bg-white text-[#0B5D3B] shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'en' ? 'bg-white text-[#0B5D3B] shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>

          {!isSubscribed && (
            <button
              type="button"
              onClick={onOpenSubscription}
              className="hidden md:inline-flex items-center px-3 py-2 text-xs font-semibold text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'bn' ? '৳৯৯ পাস' : '৳99 Pass'}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenAuth}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0B5D3B] hover:bg-[#08472D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {user ? (
              <>
                {isSubscribed ? <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" /> : <User className="w-4 h-4" />}
                <span className="max-w-[110px] truncate">{user.name}</span>
              </>
            ) : (
              <span>{t.nav.login}</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Slide-down Menu */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-[#0B5D3B] hover:bg-slate-50 rounded-lg"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth();
              }}
              className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-[#0B5D3B] rounded-lg cursor-pointer"
            >
              {user ? `${user.name} (${t.nav.account})` : t.nav.login}
            </button>
            {!isSubscribed && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSubscription();
                }}
                className="px-4 py-2.5 text-sm font-semibold text-slate-900 bg-[#F59E0B] rounded-lg cursor-pointer"
              >
                {lang === 'bn' ? '৳৯৯ সাবস্ক্রিপশন' : '৳99 Pass'}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
