import React from 'react';
import {
  Bot,
  Camera,
  CloudSun,
  Home,
  IndianRupee,
  Landmark,
  ShieldCheck,
  Sprout,
  User,
  ArrowLeft,
} from 'lucide-react';
import { tr } from '../data/i18n';
import { FarmerProfile, Language, ScreenId } from '../types/farmer';
import { LanguageToggle } from './LanguageToggle';

interface AppShellProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  farmer: FarmerProfile;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  lang,
  onChangeLang,
  activeScreen,
  onNavigate,
  farmer,
  children,
}) => {
  const sidebarItems: { id: ScreenId; labelKey: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', labelKey: 'navHome', icon: Home },
    { id: 'crop-recommendation', labelKey: 'navCrops', icon: Sprout },
    { id: 'market-prices', labelKey: 'navPrices', icon: IndianRupee },
    { id: 'disease-detection', labelKey: 'navScan', icon: Camera },
    { id: 'protection', labelKey: 'navProtection', icon: ShieldCheck },
    { id: 'chatbot', labelKey: 'navChat', icon: Bot },
    { id: 'weather', labelKey: 'navWeather', icon: CloudSun },
    { id: 'schemes', labelKey: 'navSchemes', icon: Landmark },
    { id: 'profile', labelKey: 'navProfile', icon: User },
  ];

  const bottomNavItems: { id: ScreenId; labelKey: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', labelKey: 'navHome', icon: Home },
    { id: 'market-prices', labelKey: 'navPrices', icon: IndianRupee },
    { id: 'disease-detection', labelKey: 'navScan', icon: Camera },
    { id: 'chatbot', labelKey: 'navChat', icon: Bot },
    { id: 'schemes', labelKey: 'navSchemes', icon: Landmark },
  ];

  const activeItem = sidebarItems.find((item) => item.id === activeScreen);

  return (
    <div className="min-h-screen bg-[#F6FBF7] text-slate-900 flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-emerald-100 z-30">
        <div className="h-16 px-6 flex items-center border-b border-emerald-100">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2.5 text-left cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
              <Sprout className="w-5 h-5" />
            </span>
            <span className="font-display font-bold text-base text-emerald-950 tracking-tight truncate">
              {tr('appName', lang)}
            </span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Main navigation">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-900'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="truncate">{tr(item.labelKey, lang)}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-emerald-100">
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="w-full p-2.5 rounded-xl hover:bg-emerald-50 transition-colors flex items-center gap-3 text-left cursor-pointer"
          >
            <span className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 font-bold text-sm flex items-center justify-center shrink-0">
              {farmer.fullName.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900 truncate">{farmer.fullName}</p>
              <p className="text-xs text-slate-500 truncate">
                {farmer.village} · {farmer.district}
              </p>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Top Bar (Compact 56px on mobile, clean 3-zone header on desktop) */}
        <header className="sticky top-0 z-30 h-14 lg:h-16 bg-white/95 backdrop-blur-md border-b border-emerald-100 px-4 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
          <div className="flex items-center gap-2.5 min-w-0">
            {activeScreen !== 'dashboard' ? (
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                aria-label={lang === 'te' ? 'హోమ్‌కు వెళ్ళండి' : 'Back to Dashboard'}
                className="lg:hidden min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-xl text-emerald-800 hover:bg-emerald-50 cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            ) : (
              <span className="lg:hidden w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center shrink-0">
                <Sprout className="w-4 h-4" />
              </span>
            )}
            <span className="font-display font-bold text-base lg:text-lg text-emerald-950 truncate whitespace-nowrap">
              {activeScreen === 'dashboard'
                ? tr('appName', lang)
                : activeItem
                  ? tr(activeItem.labelKey, lang)
                  : tr('appName', lang)}
            </span>
          </div>

          {/* Desktop Quick Nav Links (Zone 2) */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className={`hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeScreen === 'dashboard' ? 'text-emerald-800 font-semibold underline underline-offset-4' : ''
              }`}
            >
              {tr('navHome', lang)}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('crop-recommendation')}
              className={`hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeScreen === 'crop-recommendation' ? 'text-emerald-800 font-semibold underline underline-offset-4' : ''
              }`}
            >
              {tr('navCrops', lang)}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('market-prices')}
              className={`hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeScreen === 'market-prices' ? 'text-emerald-800 font-semibold underline underline-offset-4' : ''
              }`}
            >
              {tr('navPrices', lang)}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('weather')}
              className={`hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeScreen === 'weather' ? 'text-emerald-800 font-semibold underline underline-offset-4' : ''
              }`}
            >
              {tr('navWeather', lang)}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('schemes')}
              className={`hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeScreen === 'schemes' ? 'text-emerald-800 font-semibold underline underline-offset-4' : ''
              }`}
            >
              {tr('navSchemes', lang)}
            </button>
          </nav>

          {/* Zone 3: Language Switcher + Mobile Profile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <LanguageToggle lang={lang} onToggle={onChangeLang} compact />
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              aria-label={tr('navProfile', lang)}
              className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-emerald-800 hover:bg-emerald-50 cursor-pointer shrink-0"
            >
              <User className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Scrollable Workspace Body */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar (5 Thumb-Friendly Tabs) */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-emerald-100 grid grid-cols-5 items-center px-1"
        aria-label="Mobile bottom navigation"
      >
        {bottomNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl transition-colors cursor-pointer px-1 ${
                isActive ? 'text-emerald-700' : 'text-slate-500 hover:text-emerald-700'
              }`}
            >
              <Icon className="w-[22px] h-[22px]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-tight mt-1 whitespace-nowrap truncate max-w-full">
                {tr(item.labelKey, lang)}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
