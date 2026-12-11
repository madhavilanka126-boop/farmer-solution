import React, { useState } from 'react';
import { Cloud, CloudRain, Droplets, Sun, Wind } from 'lucide-react';
import { INDIAN_LOCATIONS } from '../data/locations';
import { getDemoWeatherForecast } from '../services/agriService';
import { FarmerProfile, Language, WeatherDay } from '../types/farmer';
import { DemoNotice } from '../components/DemoNotice';

interface WeatherScreenProps {
  lang: Language;
  farmer: FarmerProfile;
}

export const WeatherScreen: React.FC<WeatherScreenProps> = ({ lang, farmer }) => {
  const [selectedState, setSelectedState] = useState(farmer.state);
  const [selectedDistrict, setSelectedDistrict] = useState(farmer.district);

  const stateObj = INDIAN_LOCATIONS.find((s) => s.id === selectedState) || INDIAN_LOCATIONS[0];
  const forecast = getDemoWeatherForecast();
  const today = forecast[0];

  const handleStateChange = (nextState: string) => {
    setSelectedState(nextState);
    const found = INDIAN_LOCATIONS.find((s) => s.id === nextState);
    if (found && found.districts.length > 0) {
      setSelectedDistrict(found.districts[0].id);
    }
  };

  const renderConditionIcon = (cond: WeatherDay['condition'], sizeClass = 'w-7 h-7') => {
    if (cond === 'rain') return <CloudRain className={`${sizeClass} text-sky-600`} />;
    if (cond === 'partly-cloudy') return <Cloud className={`${sizeClass} text-slate-600`} />;
    if (cond === 'breezy') return <Wind className={`${sizeClass} text-emerald-700`} />;
    return <Sun className={`${sizeClass} text-amber-500`} />;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-emerald-950">
          {lang === 'te' ? 'వాతావరణ సూచన (డెమో)' : 'Weather Forecast'}
        </h1>
        <p className="mt-1 text-sm sm:text-base text-slate-600">
          {lang === 'te'
            ? 'పొలం పనులు, నీటిపారుదల మరియు పిచికారీ సమయాల కోసం నమూనా వాతావరణ ప్రణాళిక.'
            : 'Sample 7-day agricultural forecast view for planning irrigation and spraying windows.'}
        </p>
      </div>

      <DemoNotice
        lang={lang}
        titleEn="Demo Sample Weather — Not Live Meteorological Data"
        titleTe="డెమో నమూనా వాతావరణం మాత్రమే — లైవ్ వాతావరణ సమాచారం కాదు"
        detailEn="Temperatures, rain chances, and advisories below are illustrative prototype values. Real local forecasts will connect via IMD / Open-Meteo APIs later."
        detailTe="ఇక్కడ చూపిన ఉష్ణోగ్రత మరియు వర్ష సూచనలు డెమో ప్రోటోటైప్ ఉదాహరణలు మాత్రమే. అసలు వాతావరణ API తదుపరి దశలో జతచేయబడుతుంది."
      />

      {/* Location Switcher */}
      <section className="bg-white rounded-3xl border border-emerald-100 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="w-state" className="block text-sm font-semibold text-slate-800 mb-1.5">
            {lang === 'te' ? 'రాష్ట్రం' : 'State'}
          </label>
          <select
            id="w-state"
            value={selectedState}
            onChange={(e) => handleStateChange(e.target.value)}
            className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            {INDIAN_LOCATIONS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label[lang]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="w-district" className="block text-sm font-semibold text-slate-800 mb-1.5">
            {lang === 'te' ? 'జిల్లా' : 'District'}
          </label>
          <select
            id="w-district"
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            {stateObj.districts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label[lang]}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Current Demo Overview Card */}
      <section className="bg-emerald-800 text-white rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7">
          <p className="text-xs font-medium text-emerald-100">
            {selectedDistrict}, {selectedState} · {lang === 'te' ? 'డెమో నమూనా' : 'Demo Sample'}
          </p>
          <div className="mt-2 flex items-center gap-4">
            <span className="font-display font-bold text-5xl tabular-nums">
              {today.tempHighC}°C
            </span>
            <div>
              <p className="text-lg font-semibold">{today.conditionLabel[lang]}</p>
              <p className="text-sm text-emerald-100 tabular-nums">
                {lang === 'te' ? 'కనిష్టం' : 'Low'} {today.tempLowC}°C ·{' '}
                {lang === 'te' ? 'వర్ష సూచన' : 'Rain'} {today.rainChancePct}%
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm sm:text-base text-emerald-50 leading-relaxed">
            {lang === 'te' ? 'వ్యవసాయ సూచన: ' : 'Farm Advisory: '}
            {today.advisory[lang]}
          </p>
        </div>

        <div className="md:col-span-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-emerald-900/60 p-4">
            <p className="text-xs text-emerald-100 flex items-center gap-1.5">
              <Droplets className="w-4 h-4" />
              <span>{lang === 'te' ? 'గాలిలో తేమ' : 'Humidity'}</span>
            </p>
            <p className="mt-1 font-display font-bold text-2xl tabular-nums">
              {today.humidityPct}%
            </p>
          </div>
          <div className="rounded-2xl bg-emerald-900/60 p-4">
            <p className="text-xs text-emerald-100 flex items-center gap-1.5">
              <Wind className="w-4 h-4" />
              <span>{lang === 'te' ? 'గాలి వేగం' : 'Wind Speed'}</span>
            </p>
            <p className="mt-1 font-display font-bold text-2xl tabular-nums">
              {today.windKmh} km/h
            </p>
          </div>
        </div>
      </section>

      {/* 7-Day Sample Forecast List */}
      <section className="bg-white rounded-3xl border border-emerald-100 p-5 sm:p-6">
        <h2 className="font-display font-bold text-lg text-emerald-950 mb-4">
          {lang === 'te' ? '7 రోజుల నమూనా వాతావరణం & సూచనలు' : '7-Day Sample Forecast & Advisories'}
        </h2>

        <div className="divide-y divide-emerald-100">
          {forecast.map((day) => (
            <div
              key={day.dayIndex}
              className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
            >
              <div className="md:col-span-3 flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl bg-emerald-50 flex items-center justify-center shrink-0">
                  {renderConditionIcon(day.condition, 'w-6 h-6')}
                </span>
                <div>
                  <p className="font-bold text-slate-900">{day.dayLabel[lang]}</p>
                  <p className="text-xs text-slate-500">{day.conditionLabel[lang]}</p>
                </div>
              </div>

              <div className="md:col-span-3 flex items-center gap-4 text-sm tabular-nums">
                <span className="font-bold text-emerald-950">
                  {day.tempHighC}° / {day.tempLowC}°C
                </span>
                <span className="text-slate-600">
                  {lang === 'te' ? 'వర్షం' : 'Rain'} {day.rainChancePct}%
                </span>
              </div>

              <div className="md:col-span-6 text-sm text-slate-700 leading-snug">
                {day.advisory[lang]}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
