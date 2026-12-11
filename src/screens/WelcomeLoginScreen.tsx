import React, { useState } from 'react';
import { ArrowRight, Phone, Sprout, UserPlus, CheckCircle2 } from 'lucide-react';
import { tr } from '../data/i18n';
import { Language } from '../types/farmer';
import { LanguageToggle } from '../components/LanguageToggle';
import { SafeImage } from '../components/SafeImage';

interface WelcomeLoginScreenProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onLogin: (phone: string, name?: string) => void;
  onUseDemoFarmer: () => void;
  onGoToRegister: () => void;
}

export const WelcomeLoginScreen: React.FC<WelcomeLoginScreenProps> = ({
  lang,
  onChangeLang,
  onLogin,
  onUseDemoFarmer,
  onGoToRegister,
}) => {
  const [phone, setPhone] = useState('');
  const [farmerName, setFarmerName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError(
        lang === 'te'
          ? 'దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి.'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }
    setError('');
    onLogin(digits.slice(-10), farmerName.trim() || undefined);
  };

  return (
    <div className="min-h-screen bg-[#F6FBF7] flex flex-col">
      {/* Top Bar */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <span className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
            <Sprout className="w-5 h-5" />
          </span>
          <span className="font-display font-bold text-lg text-emerald-950">
            {tr('appName', lang)}
          </span>
        </div>
        <LanguageToggle lang={lang} onToggle={onChangeLang} />
      </header>

      {/* Main Split Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Agricultural Hero Illustration & Value Summary */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-3xl border border-emerald-100 overflow-hidden">
            <div className="relative h-56 sm:h-72 lg:h-80 w-full overflow-hidden bg-emerald-50">
              <SafeImage
                src="/src/assets/images/farmer_welcome_hero_1796980405694.jpg"
                alt={lang === 'te' ? 'పచ్చని పొలంలో స్మార్ట్ రైతు' : 'Indian farmer holding digital tablet in lush green paddy fields'}
                className="w-full h-full object-cover"
                fallbackTitle={tr('appName', lang)}
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center">
              <p className="text-xs font-semibold text-emerald-700 tracking-wide">
                {lang === 'te' ? 'భారతీయ రైతుల కోసం · తెలుగు & ఇంగ్లీష్' : 'Built for Indian Farmers · English & Telugu'}
              </p>
              <h1 className="mt-2 font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-emerald-950 leading-tight text-balance">
                {tr('welcomeTitle', lang)}
              </h1>
              <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                {tr('welcomeSubtitle', lang)}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{lang === 'te' ? 'గ్రామం & నేల ఆధారిత సూచనలు' : 'Village & soil-tailored crop advice'}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{lang === 'te' ? 'పెద్ద బటన్లు & సులభమైన తెలుగు' : 'Large tap controls in clear Telugu'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Simple Sign-In & Demo Entry Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-emerald-100 p-6 sm:p-8 flex flex-col justify-center">
            <h2 className="font-display font-bold text-2xl text-emerald-950">
              {tr('loginHeading', lang)}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              {lang === 'te'
                ? 'మీ మొబైల్ నంబర్ తో ప్రవేశించండి లేదా డెమో ఖాతాతో పరీక్షించండి.'
                : 'Sign in with your mobile number or explore instantly with our demo farmer profile.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="login-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  {tr('mobileLabel', lang)}
                </label>
                <div className="relative">
                  <Phone className="w-5 h-5 text-emerald-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={tr('mobilePlaceholder', lang)}
                    className="w-full min-h-[48px] pl-11 pr-4 py-3 rounded-xl border border-slate-300 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="login-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  {tr('farmerNameLoginLabel', lang)}
                </label>
                <input
                  id="login-name"
                  type="text"
                  value={farmerName}
                  onChange={(e) => setFarmerName(e.target.value)}
                  placeholder={tr('fullNamePlaceholder', lang)}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                />
              </div>

              {error && (
                <p className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{tr('signInBtn', lang)}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-medium text-slate-400">
                {lang === 'te' ? 'లేదా' : 'OR'}
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={onUseDemoFarmer}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl border-2 border-emerald-700 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-900 font-semibold text-sm sm:text-base transition-colors cursor-pointer"
              >
                {tr('demoFarmerBtn', lang)}
              </button>

              <button
                type="button"
                onClick={onGoToRegister}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <UserPlus className="w-5 h-5 text-emerald-700" />
                <span>{tr('registerBtn', lang)}</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
