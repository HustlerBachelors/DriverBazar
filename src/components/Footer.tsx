import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, Globe, ExternalLink } from 'lucide-react';
import { Language } from '../types';
import { copy } from '../i18n/translations';

interface FooterProps {
  lang: Language;
  onOpenLegal: (tab: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenLegal }) => {
  const t = copy[lang];

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* About */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-2.5 text-white text-xl font-bold">
            <span className="w-8 h-8 rounded-lg bg-[#0B5D3B] text-white flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="2.5" fill="#F59E0B" stroke="none" />
                <path d="M12 3v6.5M4.5 16.5l5.3-3M19.5 16.5l-5.3-3" />
              </svg>
            </span>
            <span>DriverBazar</span>
          </div>
          <p className="text-sm font-semibold text-[#F59E0B]">{t.tagline}</p>
          <p className="text-sm text-slate-400 leading-relaxed max-w-md">{t.footer.about}</p>
          <div className="space-y-2 text-xs text-slate-400 pt-2">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
              <span>{t.footer.address}</span>
            </p>
            <p className="flex items-center gap-2 tabular-nums">
              <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <a href="tel:+8801711009988" className="hover:text-white">
                {t.footer.phone}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <a href="mailto:support@driverbazar.com.bd" className="hover:text-white">
                {t.footer.email}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <a
                href="https://driverbazar.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-2"
              >
                https://driverbazar.netlify.app/
              </a>
            </p>
          </div>
        </div>

        {/* Platform Links */}
        <div className="md:col-span-3 space-y-3">
          <h3 className="text-sm font-bold text-white">{t.footer.quickLinks}</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#find-driver" className="hover:text-white transition-colors">
                {t.nav.findDriver}
              </a>
            </li>
            <li>
              <a href="#monthly-driver" className="hover:text-white transition-colors">
                {t.nav.monthlyDriver}
              </a>
            </li>
            <li>
              <a href="#single-ride" className="hover:text-white transition-colors">
                {t.nav.singleRide}
              </a>
            </li>
            <li>
              <a href="#for-drivers" className="hover:text-white transition-colors">
                {t.nav.forDrivers}
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-white transition-colors">
                {t.nav.pricing}
              </a>
            </li>
          </ul>
        </div>

        {/* Legal & Social */}
        <div className="md:col-span-4 space-y-6">
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white">{t.footer.legal}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t.footer.privacy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t.footer.terms}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white">{t.footer.connect}</h3>
            <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-600 text-white transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-600 text-white transition-colors"
              >
                YouTube
              </a>
              <a
                href="https://wa.me/8801711009988"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-[#0B5D3B] hover:bg-[#08472D] text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://driverbazar.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-slate-950 hover:text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'সাইট ভিজিট করুন' : 'Visit Website'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-900 py-5 px-4 text-center text-xs text-slate-500">
        {t.footer.copyright}
      </div>
    </footer>
  );
};
