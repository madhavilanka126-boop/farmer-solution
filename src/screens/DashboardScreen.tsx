import React from 'react';
import {
  AlertTriangle,
  Bot,
  Bug,
  Camera,
  ChevronRight,
  CloudSun,
  IndianRupee,
  Landmark,
  ShieldAlert,
  Sprout,
  User,
} from 'lucide-react';
import { tr } from '../data/i18n';
import { CROP_OPTIONS } from '../data/locations';
import { getDemoWeatherForecast } from '../services/agriService';
import { FarmerProfile, Language, ProtectionTab, ScreenId } from '../types/farmer';
import { SafeImage } from '../components/SafeImage';

interface DashboardScreenProps {
  lang: Language;
  farmer: FarmerProfile;
  onNavigate: (screen: ScreenId, protectionTab?: ProtectionTab) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  lang,
  farmer,
  onNavigate,
}) => {
  const todayWeather = getDemoWeatherForecast()[0];

  const farmerCropNames = farmer.primaryCrops
    .map((id) => CROP_OPTIONS.find((c) => c.id === id)?.name[lang])
    .filter(Boolean)
    .join(' · ');

  const featureCards: {
    id: string;
    titleKey: string;
    descKey: string;
    icon: React.ComponentType<{ className?: string }>;
    accentBg: string;
    accentIcon: string;
    onClick: () => void;
  }[] = [
    {
      id: 'crop-rec',
      titleKey: 'cardCropRecTitle',
      descKey: 'cardCropRecDesc',
      icon: Sprout,
      accentBg: 'bg-emerald-100',
      accentIcon: 'text-emerald-800',
      onClick: () => onNavigate('crop-recommendation'),
    },
    {
      id: 'market-prices',
      titleKey: 'cardMarketTitle',
      descKey: 'cardMarketDesc',
      icon: IndianRupee,
      accentBg: 'bg-emerald-100',
      accentIcon: 'text-emerald-800',
      onClick: () => onNavigate('market-prices'),
    },
    {
      id: 'disease-detection',
      titleKey: 'cardDiseaseTitle',
      descKey: 'cardDiseaseDesc',
      icon: Camera,
      accentBg: 'bg-emerald-100',
      accentIcon: 'text-emerald-800',
      onClick: () => onNavigate('disease-detection'),
    },
    {
      id: 'pest-protection',
      titleKey: 'cardPestTitle',
      descKey: 'cardPestDesc',
      icon: Bug,
      accentBg: 'bg-emerald-100',
      accentIcon: 'text-emerald-800',
      onClick: () => onNavigate('protection', 'pest'),
    },
    {
      id: 'animal-bird',
      titleKey: 'cardAnimalTitle',
      descKey: 'cardAnimalDesc',
      icon: ShieldAlert,
      accentBg: 'bg-emerald-100',
      accentIcon: 'text-emerald-800',
      onClick: () => onNavigate('protection', 'animal-bird'),
    },
    {
      id: 'ai-assistant',
      titleKey: 'cardAssistantTitle',
      descKey: 'cardAssistantDesc',
      icon: Bot,
      accentBg: 'bg-emerald-100',
      accentIcon: 'text-emerald-800',
      onClick: () => onNavigate('chatbot'),
    },
  ];

  const farmingAlerts = [
    {
      id: 'alert-1',
      title:
        lang === 'te'
          ? 'సాయంత్రం పిచికారీ సమయం (డెమో సూచన)'
          : 'Evening Spray Advisory (Demo Sample)',
      message:
        lang === 'te'
          ? 'ఆకు మచ్చ & రసం పీల్చే పురుగుల కోసం సాయంత్రం 4:30 తర్వాత వేప నూనె పిచికారీ చేయడం మంచిది.'
          : 'Schedule Neem oil sprays after 4:30 PM when wind settles and beneficial pollinators are inactive.',
      actionLabel: lang === 'te' ? 'రక్షణ చిట్కాలు చూడండి' : 'Open Protection Guide',
      target: () => onNavigate('protection', 'pest'),
    },
    {
      id: 'alert-2',
      title:
        lang === 'te'
          ? 'నేల ఆరోగ్య పరీక్ష & పథకాలు'
          : 'Soil Card & Subsidy Checklist',
      message:
        lang === 'te'
          ? 'తదుపరి పంటకు ముందు రైతు సేవా కేంద్రంలో e-KYC మరియు భూసార కార్డు వివరాలు సరిచూసుకోండి.'
          : 'Verify e-KYC and Soil Health Card entries before Rabi/Kharif input subsidies open.',
      actionLabel: lang === 'te' ? 'ప్రభుత్వ పథకాలు చూడండి' : 'View Govt Schemes',
      target: () => onNavigate('schemes'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Hero Greeting + Farm Illustration */}
      <section className="bg-white rounded-3xl border border-emerald-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-center">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl overflow-hidden border border-emerald-200 shrink-0 bg-emerald-50">
              <SafeImage
                src="/src/assets/images/indian_farmer_avatar_1796980406635.jpg"
                alt={farmer.fullName}
                className="w-full h-full object-cover"
                fallbackTitle={farmer.fullName}
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 truncate">
                {farmer.village} · {farmer.district} · {farmer.state}
              </p>
              <h1 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-emerald-950 truncate">
                {tr('goodMorning', lang)}, {farmer.fullName}
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            {tr('dashboardIntro', lang)}
          </p>

          <p className="mt-3 text-xs sm:text-sm text-emerald-800 font-medium">
            {lang === 'te' ? 'మీ పొలం: ' : 'Your Farm: '}
            <span className="tabular-nums">{farmer.farmSizeAcres}</span>{' '}
            {lang === 'te' ? 'ఎకరాలు' : 'Acres'}
            {farmerCropNames ? ` · ${farmerCropNames}` : ''}
          </p>
        </div>

        <div className="lg:col-span-5 h-44 sm:h-52 lg:h-auto bg-emerald-50">
          <SafeImage
            src="/src/assets/images/dashboard_farm_banner_1796980405234.jpg"
            alt={lang === 'te' ? 'స్మార్ట్ వ్యవసాయ పొలం చిత్రం' : 'Smart Indian farm illustration with drip irrigation'}
            className="w-full h-full object-cover"
            fallbackTitle={tr('appName', lang)}
          />
        </div>
      </section>

      {/* Weather Summary + Farming Alerts Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Weather Summary Card (Demo Sample) */}
        <div className="lg:col-span-5 bg-emerald-800 text-white rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-emerald-100">
                  {tr('weatherSummaryTitle', lang)}
                </p>
                <p className="mt-1 text-sm text-emerald-50 font-medium">
                  {farmer.district}, {farmer.state}
                </p>
              </div>
              <CloudSun className="w-9 h-9 text-amber-300 shrink-0" />
            </div>

            <div className="mt-4 flex items-baseline gap-4">
              <span className="font-display font-bold text-4xl tabular-nums">
                {todayWeather.tempHighC}°C
              </span>
              <span className="text-sm text-emerald-100">
                {todayWeather.conditionLabel[lang]} ·{' '}
                {lang === 'te' ? 'తేమ' : 'Humidity'}{' '}
                <span className="tabular-nums">{todayWeather.humidityPct}%</span>
              </span>
            </div>

            <p className="mt-3 text-sm text-emerald-50/90 leading-relaxed">
              {todayWeather.advisory[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('weather')}
            className="mt-5 w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white text-emerald-900 hover:bg-emerald-50 font-semibold text-sm flex items-center justify-between transition-colors cursor-pointer"
          >
            <span>{tr('view7DayForecast', lang)}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Farming Alerts */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-emerald-100 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="font-display font-bold text-lg text-emerald-950 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <span>{tr('farmingAlertsTitle', lang)}</span>
            </h2>
            <span className="text-xs font-medium text-slate-500">
              {tr('demoBadgeLabel', lang)}
            </span>
          </div>

          <div className="divide-y divide-emerald-100">
            {farmingAlerts.map((alert) => (
              <div key={alert.id} className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900">{alert.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 leading-snug">{alert.message}</p>
                </div>
                <button
                  type="button"
                  onClick={alert.target}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-emerald-200 bg-emerald-50/60 hover:bg-emerald-100 text-emerald-900 font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  {alert.actionLabel}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Six Main Feature Cards */}
      <section>
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2 className="font-display font-bold text-xl text-emerald-950">
            {tr('quickToolsHeading', lang)}
          </h2>
          <span className="text-xs font-medium text-slate-500">
            {lang === 'te' ? '6 ప్రధాన సేవలు' : '6 Core Features'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={card.onClick}
                className="group bg-white rounded-2xl border border-emerald-100 hover:border-emerald-400 p-5 text-left flex items-start gap-4 transition-colors cursor-pointer min-h-[112px]"
              >
                <span
                  className={`w-14 h-14 rounded-2xl ${card.accentBg} ${card.accentIcon} flex items-center justify-center shrink-0 group-hover:bg-emerald-700 group-hover:text-white transition-colors`}
                >
                  <Icon className="w-7 h-7" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-bold text-base sm:text-lg text-emerald-950 leading-snug">
                    {tr(card.titleKey, lang)}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-snug">
                    {tr(card.descKey, lang)}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-700 shrink-0 mt-1" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Secondary Quick Access: Govt Schemes & Profile */}
      <section>
        <h2 className="font-display font-bold text-lg text-emerald-950 mb-3">
          {tr('moreServicesHeading', lang)}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('schemes')}
            className="bg-white rounded-2xl border border-emerald-100 hover:border-emerald-400 p-4 sm:p-5 flex items-center justify-between gap-4 text-left cursor-pointer transition-colors min-h-[76px]"
          >
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <Landmark className="w-6 h-6" />
              </span>
              <div>
                <p className="font-display font-bold text-base text-emerald-950">
                  {lang === 'te' ? 'ప్రభుత్వ పథకాలు & సబ్సిడీలు' : 'Government Schemes & Subsidies'}
                </p>
                <p className="text-sm text-slate-600">
                  {lang === 'te' ? 'PM-KISAN, పంట బీమా, డ్రిప్ సబ్సిడీ' : 'PM-KISAN, Crop Insurance, Drip Subsidy'}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="bg-white rounded-2xl border border-emerald-100 hover:border-emerald-400 p-4 sm:p-5 flex items-center justify-between gap-4 text-left cursor-pointer transition-colors min-h-[76px]"
          >
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <User className="w-6 h-6" />
              </span>
              <div>
                <p className="font-display font-bold text-base text-emerald-950">
                  {lang === 'te' ? 'రైతు ప్రొఫైల్ & భాష' : 'Farmer Profile & Settings'}
                </p>
                <p className="text-sm text-slate-600">
                  {lang === 'te' ? 'గ్రామం, పంటలు మరియు భాష మార్చుకోండి' : 'Update village, crops & language'}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
};
